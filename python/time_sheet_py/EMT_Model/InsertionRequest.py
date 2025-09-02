from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class InsertionRequest(BaseModel):
    work_id: str
    date: str
    task: str
    tool: str
    task_type: str
    ticket_id: str
    ticket_system: str
    hours_spent: str
    comments: Optional['str']
    status: str
    client: str
