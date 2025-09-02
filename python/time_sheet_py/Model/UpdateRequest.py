from pydantic import BaseModel
from typing import Optional


class Update(BaseModel):
    year: Optional[int]
    month: Optional[str]
    branch: Optional[str]
    team_name: Optional[str]
    member_email: Optional[str]
    tool: Optional[str]
    update_key: Optional[str]
