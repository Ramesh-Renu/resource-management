from typing import List
from Model.Team import Team


class TimeSheet:
    branch: str
    teams: List[Team]
    year: str

    def __init__(self, branch: str, teams: List[Team], year: str) -> None:
        self.branch = branch
        self.teams = teams
        self.year = year

    def to_dict(self):
        return {
            'branch': self.branch,
            'teams': [team.to_dict() for team in self.teams],
            'year': self.year
        }
