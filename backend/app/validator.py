from .schemas import TradeCreate


def evaluate_trade_status(trade: TradeCreate) -> str:
    """
    Apply validation logic:
    If result == LOSS and any confirmation == false -> WRONG else VALID.
    """
    confirmations = [
        trade.mtf_analysis,
        trade.ltf_confirmation,
        trade.mss,
        trade.choch,
        trade.candle_confirmation,
    ]

    if trade.result.upper() == "LOSS" and not all(confirmations):
        return "WRONG"
    return "VALID"

