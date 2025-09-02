from typing import List
from RMT_Model import OnDutyEmployee


class ODDocModel:
    od_list: List[OnDutyEmployee]
    year: str

    def __init__(self, od_list: List[OnDutyEmployee], year: str) -> None:
        self.od_list = od_list
        self.year = year

    def to_dict(self):
        return {
            "od_list": self.od_list,
            "year": self.year
        }
