# Optimizer Lab API

FastAPI + PyTorch service for the first live experiment on the Anuska Ghosh portfolio.

## Experiment contract

- Optimizer: Adam
- Learning rate: 0.001
- Epochs: 100
- Dataset: deterministic scikit-learn Make Moons data
- Model: 2 → 32 → 16 → 1 multilayer perceptron
- Loss: binary cross-entropy with logits
- Device: CPU
- Updates: training loss, validation loss, training accuracy and validation accuracy after every epoch

The API reports metrics measured from the running model. It does not generate synthetic progress values.

## Local setup

Use Python 3.11 or newer.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

On Windows, activate with `.venv\\Scripts\\activate`.

Health check: `http://localhost:8000/health`

WebSocket: `ws://localhost:8000/ws/train/adam`

The browser must send a JSON message `{"type":"stop"}` to request cancellation.

## Next.js configuration

Create `.env.local` in the portfolio root:

```env
NEXT_PUBLIC_OPTIMIZER_WS_URL=ws://localhost:8000
```

Restart the Next.js dev server after changing environment variables.

For production, set `NEXT_PUBLIC_OPTIMIZER_WS_URL=wss://YOUR-API-HOST` in the frontend hosting environment. Set `FRONTEND_ORIGINS` in the backend environment to the exact production origins, separated by commas.

## Operational safeguards

The service accepts a small fixed experiment rather than arbitrary visitor-supplied Python or model code. Concurrent training sessions are capped by `MAX_ACTIVE_SESSIONS` (default 2). Deploy with a CPU-appropriate instance and monitor memory/CPU before increasing that limit.
