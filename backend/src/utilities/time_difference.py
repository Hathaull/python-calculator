from datetime import datetime, timedelta, timezone

def time_difference(time1: datetime, time2 : datetime | None = None) -> timedelta:
    if time2 is None:
        time2 = datetime.now(timezone.utc)

    return abs(time1 - time2)

def days_from(days: int, start_date: datetime | None = None) -> datetime:
    if start_date is None:
        start_date = datetime.now(timezone.utc)

    return start_date + timedelta(days=days)
