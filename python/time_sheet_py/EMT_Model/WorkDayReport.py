from datetime import datetime


class WorkDayReport:
    work_id: str
    date: datetime
    tool: str
    task: str
    task_type: str
    ticket_id: str
    ticket_system: str
    hours_spent: str
    comments: str
    status: str
    client: str

    def __init__(self, work_id, date, tool,
                 task, task_type, ticket_id, ticket_system, status, comments, hours_spent, client):
        self.work_id = work_id
        self.date = date
        self.tool = tool
        self.task = task
        self.task_type = task_type
        self.ticket_id = ticket_id
        self.ticket_system = ticket_system
        self.status = status
        self.comments = comments
        self.hours_spent = hours_spent
        self.client = client
