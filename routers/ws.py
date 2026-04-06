# routers/ws.py
import asyncio
import json

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from database import redis_client

router = APIRouter()


@router.websocket("/ws/metrics")
async def ws_metrics(websocket: WebSocket):
    """Stream real-time metric updates via Redis Pub/Sub."""
    await websocket.accept()
    pubsub = redis_client.pubsub()
    pubsub.subscribe("metrics:updates")
    try:
        while True:
            message = pubsub.get_message(ignore_subscribe_messages=True, timeout=1.0)
            if message:
                await websocket.send_text(message["data"])
            else:
                # keep-alive ping every second
                await asyncio.sleep(0.5)
    except WebSocketDisconnect:
        pass
    finally:
        pubsub.unsubscribe("metrics:updates")
        pubsub.close()
