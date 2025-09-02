from datetime import datetime


class OnDutyEmployee:
    employee_id: str
    shift_start_time: datetime
    shift_end_time: datetime

    def __init__(self, employee_id: str, shift_start_time: datetime, shift_end_time: datetime):
        self.employee_id = employee_id
        self.shift_start_time = shift_start_time
        self.shift_end_time = shift_end_time

    def to_dict(self):
        return {
            "employee_id": self.employee_id,
            "shift_start_time": self.shift_start_time,
            "shift_end_time": self.shift_end_time
        }