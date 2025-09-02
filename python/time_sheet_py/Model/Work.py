import uuid
from datetime import datetime
from typing import Optional


class Work:
    work_id: str
    date: datetime
    task: str
    tool: str
    task_type: str
    ticket_id: str
    ticket_system: str
    hours_spent: str
    comments: str
    status: str
    client: str

    def __init__(self, work_id: str, date: datetime, task: str, tool: str, task_type: str, ticket_id: str,
                 ticket_system: str, hours_spent: str, comments: str, status: str, client: str) -> None:
        self.work_id = work_id
        self.date = date
        self.task = task
        self.tool = tool
        self.task_type = task_type
        self.ticket_id = ticket_id
        self.ticket_system = ticket_system
        self.hours_spent = hours_spent
        self.comments = comments
        self.status = status
        self.client = client

    def to_dict(self):
        return {
            "work_id": self.work_id,
            "date": self.date,
            "task": self.task,
            "tool": self.tool,
            "task_type": self.task_type,
            "ticket_id": str(self.ticket_id),
            "ticket_system": self.ticket_system,
            "hours_spent": self.hours_spent,
            "comments": self.comments,
            "status": self.status,
            "client": self.client
        }
