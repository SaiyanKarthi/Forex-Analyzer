from datetime import datetime
from sqlalchemy import Boolean, Column, DateTime, Integer, String

from .database import Base


class Trade(Base):
    __tablename__ = "trades"

    id = Column(Integer, primary_key=True, index=True)
    pair = Column(String, nullable=False)
    bias = Column(String, nullable=False)
    mtf_analysis = Column(Boolean, default=False)
    ltf_confirmation = Column(Boolean, default=False)
    mss = Column(Boolean, default=False)
    choch = Column(Boolean, default=False)
    candle_confirmation = Column(Boolean, default=False)
    screenshot_path = Column(String, nullable=True)
    result = Column(String, nullable=False)
    trade_status = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

