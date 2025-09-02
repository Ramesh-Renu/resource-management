from typing import List
from Model.Work import Work


class TeamMember:
    email: str
    name: str
    code: str
    is_lead: bool
    employee_category: str
    position: str
    employment_status: bool
    works: List[Work]

    def to_dict(self):
        return {
            "email": self.email,
            "name": self.name,
            "code": str(self.code),
            "is_lead": self.is_lead,
            "employee_category": self.employee_category,
            "position": self.position,
            "employment_status": self.employment_status,
            "works": [work.to_dict() for work in self.works]
        }

    def __init__(self, email: str, name: str, code: str, is_lead: bool, employee_category: str,
                 position: str, employment_status: bool, works: List[Work]) -> None:
        self.email = email
        self.name = name
        self.code = code
        self.is_lead = is_lead
        self.employee_category = employee_category
        self.position = position
        self.employment_status = employment_status
        self.works = works
