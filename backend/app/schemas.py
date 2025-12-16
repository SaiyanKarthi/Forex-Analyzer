from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class TradeBase(BaseModel):
    pair: str = Field(..., description="Trading pair")
    bias: str = Field(..., description="BUY or SELL")
    mtf_analysis: bool
    ltf_confirmation: bool
    mss: bool
    choch: bool
    candle_confirmation: bool
    result: str = Field(..., description="WIN, LOSS, or BE")


class TradeCreate(TradeBase):
    pass


class Trade(TradeBase):
    id: int
    screenshot_path: Optional[str]
    trade_status: str
    created_at: datetime

    class Config:
        orm_mode = True

