from __future__ import annotations

import asyncio
import os

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from training.adam_trainer import train_adam


def _csv_env(name: str, default: str) -> list[str]:
    return [item.strip() for item in os.getenv(name, default).split(",") if item.strip()]


ALLOWED_ORIGINS = _csv_env(
    "FRONTEND_ORIGINS",
    "http://localhost:3000,https://anuskaghosh.com,https://www.anuskaghosh.com",
)
MAX_ACTIVE_SESSIONS = max(1, int(os.getenv("MAX_ACTIVE_SESSIONS", "2")))
active_sessions = 0

app = FastAPI(
    title="Optimizer Lab API",
    version="0.1.0",
    description="Live PyTorch experiments for the Anuska Ghosh portfolio.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/")
async def health() -> dict[str, str]:
    return {"status": "ok", "service": "optimizer-lab-api"}


@app.get("/health")
async def health_check() -> dict[str, str | int]:
    return {
        "status": "ok",
        "service": "optimizer-lab-api",
        "active_training_sessions": active_sessions,
        "max_training_sessions": MAX_ACTIVE_SESSIONS,
    }


async def _listen_for_stop(websocket: WebSocket, stop_event: asyncio.Event) -> None:
    try:
        while True:
            message = await websocket.receive_json()
            if isinstance(message, dict) and message.get("type") == "stop":
                stop_event.set()
                return
    except WebSocketDisconnect:
        stop_event.set()


@app.websocket("/ws/train/adam")
async def adam_training(websocket: WebSocket) -> None:
    global active_sessions

    origin = websocket.headers.get("origin")
    if origin and origin not in ALLOWED_ORIGINS:
        await websocket.close(code=1008)
        return

    if active_sessions >= MAX_ACTIVE_SESSIONS:
        await websocket.accept()
        await websocket.send_json({
            "type": "error",
            "message": "The experiment lab is busy. Please try again shortly.",
        })
        await websocket.close(code=1013)
        return

    active_sessions += 1
    await websocket.accept()
    stop_event = asyncio.Event()
    listener = asyncio.create_task(_listen_for_stop(websocket, stop_event))

    try:
        await train_adam(
            websocket=websocket,
            stop_event=stop_event,
            epochs=100,
            learning_rate=0.001,
        )
        if stop_event.is_set():
            await websocket.send_json({
                "type": "stopped",
                "message": "Training was stopped by the visitor.",
            })
    except WebSocketDisconnect:
        stop_event.set()
    except Exception:
        try:
            await websocket.send_json({
                "type": "error",
                "message": "Training failed. Please retry or inspect the service logs.",
            })
        except (RuntimeError, WebSocketDisconnect):
            pass
    finally:
        stop_event.set()
        listener.cancel()
        try:
            await listener
        except asyncio.CancelledError:
            pass
        active_sessions = max(0, active_sessions - 1)
        try:
            await websocket.close()
        except (RuntimeError, WebSocketDisconnect):
            pass


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", "8000")),
        reload=False,
    )
