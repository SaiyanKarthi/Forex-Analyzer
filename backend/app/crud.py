import os
import shutil
import uuid
from datetime import datetime, timedelta
from typing import List, Optional

from fastapi import UploadFile
from sqlalchemy.orm import Session

from . import models, schemas
from .validator import evaluate_trade_status

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "uploads")


def save_upload_file(upload_file: UploadFile) -> str:
    """
    Save uploaded screenshot to the uploads directory and return relative path.
    """
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    extension = os.path.splitext(upload_file.filename or "")[1]
    unique_name = f"{uuid.uuid4().hex}{extension}"
    destination = os.path.join(UPLOAD_DIR, unique_name)

    with open(destination, "wb") as buffer:
        shutil.copyfileobj(upload_file.file, buffer)

    # Return path that can be used by the client via /uploads mount
    return f"/uploads/{unique_name}"


def create_trade(
    db: Session, trade_data: schemas.TradeCreate, screenshot: Optional[UploadFile]
) -> models.Trade:
    """
    Create a trade record, handle file upload, and apply validation logic.
    """
    screenshot_path = None
    if screenshot:
        screenshot_path = save_upload_file(screenshot)

    trade_status = evaluate_trade_status(trade_data)

    db_trade = models.Trade(
        pair=trade_data.pair,
        bias=trade_data.bias,
        mtf_analysis=trade_data.mtf_analysis,
        ltf_confirmation=trade_data.ltf_confirmation,
        mss=trade_data.mss,
        choch=trade_data.choch,
        candle_confirmation=trade_data.candle_confirmation,
        screenshot_path=screenshot_path,
        result=trade_data.result,
        trade_status=trade_status,
        created_at=datetime.utcnow(),
    )
    db.add(db_trade)
    db.commit()
    db.refresh(db_trade)
    return db_trade


def get_trades(db: Session, pair: Optional[str] = None) -> List[models.Trade]:
    query = db.query(models.Trade)
    if pair:
        query = query.filter(models.Trade.pair == pair)
    return query.order_by(models.Trade.created_at.desc()).all()


def get_report(db: Session, pair: str, period: str) -> dict:
    now = datetime.utcnow()

    if period == "daily":
        start_date = datetime(now.year, now.month, now.day)
    elif period == "weekly":
        start_date = now - timedelta(days=7)
    elif period == "monthly":
        start_date = datetime(now.year, now.month, 1)
    elif period == "yearly":
        start_date = datetime(now.year, 1, 1)
    else:
        start_date = datetime.min

    query = (
        db.query(models.Trade)
        .filter(models.Trade.pair == pair)
        .filter(models.Trade.created_at >= start_date)
    )

    total_trades = query.count()
    wins = query.filter(models.Trade.result == "WIN").count()
    losses = query.filter(models.Trade.result == "LOSS").count()
    wrong_trades = query.filter(models.Trade.trade_status == "WRONG").count()
    win_rate = (wins / total_trades) * 100 if total_trades > 0 else 0.0

    return {
        "pair": pair,
        "period": period,
        "total_trades": total_trades,
        "wins": wins,
        "losses": losses,
        "win_rate": round(win_rate, 2),
        "wrong_trades": wrong_trades,
    }

