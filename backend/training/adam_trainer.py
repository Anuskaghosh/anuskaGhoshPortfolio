from __future__ import annotations

import asyncio

import numpy as np
import torch
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from torch import nn
from torch.utils.data import DataLoader, TensorDataset
from fastapi import WebSocket


class MoonClassifier(nn.Module):
    """Small feed-forward classifier for the two-dimensional Make Moons task."""

    def __init__(self) -> None:
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(2, 32),
            nn.ReLU(),
            nn.Linear(32, 16),
            nn.ReLU(),
            nn.Linear(16, 1),
        )

    def forward(self, features: torch.Tensor) -> torch.Tensor:
        return self.layers(features)


def _accuracy(logits: torch.Tensor, targets: torch.Tensor) -> float:
    predictions = (torch.sigmoid(logits) >= 0.5).float()
    return float((predictions == targets).float().mean().item() * 100.0)


async def train_adam(
    websocket: WebSocket,
    stop_event: asyncio.Event,
    epochs: int = 100,
    learning_rate: float = 0.001,
) -> None:
    """Train one reproducible CPU model and stream real metrics each epoch."""
    torch.manual_seed(42)
    np.random.seed(42)
    torch.set_num_threads(1)

    features, labels = make_moons(
        n_samples=1600,
        noise=0.20,
        random_state=42,
    )

    x_train, x_val, y_train, y_val = train_test_split(
        features,
        labels,
        test_size=0.20,
        random_state=42,
        stratify=labels,
    )

    scaler = StandardScaler()
    x_train = scaler.fit_transform(x_train)
    x_val = scaler.transform(x_val)

    train_x = torch.tensor(x_train, dtype=torch.float32)
    train_y = torch.tensor(y_train.reshape(-1, 1), dtype=torch.float32)
    val_x = torch.tensor(x_val, dtype=torch.float32)
    val_y = torch.tensor(y_val.reshape(-1, 1), dtype=torch.float32)

    generator = torch.Generator().manual_seed(42)
    train_loader = DataLoader(
        TensorDataset(train_x, train_y),
        batch_size=32,
        shuffle=True,
        generator=generator,
    )

    model = MoonClassifier()
    loss_function = nn.BCEWithLogitsLoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=learning_rate)

    await websocket.send_json({
        "type": "started",
        "optimizer": "Adam",
        "learning_rate": learning_rate,
        "total_epochs": epochs,
        "dataset": "make_moons",
        "train_samples": len(train_x),
        "validation_samples": len(val_x),
        "device": "cpu",
    })

    for epoch in range(1, epochs + 1):
        if stop_event.is_set():
            return

        model.train()
        total_loss = 0.0

        for batch_x, batch_y in train_loader:
            optimizer.zero_grad(set_to_none=True)
            logits = model(batch_x)
            loss = loss_function(logits, batch_y)
            loss.backward()
            optimizer.step()
            total_loss += float(loss.item()) * len(batch_x)

        train_loss = total_loss / len(train_x)

        model.eval()
        with torch.no_grad():
            train_logits = model(train_x)
            val_logits = model(val_x)
            train_accuracy = _accuracy(train_logits, train_y)
            val_accuracy = _accuracy(val_logits, val_y)
            val_loss = float(loss_function(val_logits, val_y).item())

        await websocket.send_json({
            "type": "progress",
            "epoch": epoch,
            "total_epochs": epochs,
            "train_loss": round(train_loss, 6),
            "val_loss": round(val_loss, 6),
            "train_accuracy": round(train_accuracy, 2),
            "val_accuracy": round(val_accuracy, 2),
        })

        # Yield so the stop-command listener and other WebSocket sessions run.
        await asyncio.sleep(0)

    if not stop_event.is_set():
        await websocket.send_json({
            "type": "completed",
            "message": "Adam training completed.",
            "total_epochs": epochs,
        })
