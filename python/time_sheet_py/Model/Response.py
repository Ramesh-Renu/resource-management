from typing import List
from typing import Optional


class Response:
    root_value: str
    months: List
    year: Optional[str]

    def __init__(self, root_value: str, months: List, year: Optional[str]) -> None:
        super().__init__()
        self.root_value = root_value
        self.months = months
        self.year = year

