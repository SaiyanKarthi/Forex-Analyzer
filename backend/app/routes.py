from fastapi import APIRouter, Depends, File, Form, UploadFile, HTTPException
from sqlalchemy.orm import Session

from . import crud, schemas
from .database import get_db

router = APIRouter()


@router.post("/trade", response_model=schemas.Trade)
async def create_trade(
    pair: str = Form(...),
    bias: str = Form(...),
    mtf_analysis: bool = Form(...),
    ltf_confirmation: bool = Form(...),
    mss: bool = Form(...),
    choch: bool = Form(...),
    candle_confirmation: bool = Form(...),
    result: str = Form(...),
    screenshot: UploadFile | None = File(None),
    db: Session = Depends(get_db),
):
    trade_data = schemas.TradeCreate(
        pair=pair,
        bias=bias,
        mtf_analysis=mtf_analysis,
        ltf_confirmation=ltf_confirmation,
        mss=mss,
        choch=choch,
        candle_confirmation=candle_confirmation,
        result=result,
    )

    created = crud.create_trade(db, trade_data, screenshot)
    return created


@router.get("/trades", response_model=list[schemas.Trade])
def list_trades(pair: str | None = None, db: Session = Depends(get_db)):
    return crud.get_trades(db, pair)


@router.get("/report")
def get_report(pair: str, period: str, db: Session = Depends(get_db)):
    allowed_periods = {"daily", "weekly", "monthly", "yearly"}
    if period not in allowed_periods:
        raise HTTPException(status_code=400, detail="Invalid period")
    return crud.get_report(db, pair, period)

