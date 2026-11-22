from datetime import date, timedelta

def time_difference(time1: date, time2 : date | None = None) -> timedelta:
    if time2 is None:
        time2 = date.today()

    return abs(time1 - time2)

def days_from(days: int, start_date: date | None = None) -> date:
    if start_date is None:
        start_date = date.today()

    return start_date + timedelta(days=days)
