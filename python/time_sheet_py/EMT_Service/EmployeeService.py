import json
from typing import List
import pandas as pd

from EMT_Model.InsertionRequest import InsertionRequest
from EMT_Model.DeletionRequest import DeletionRequest
from deprecated import deprecated

from Model.TimeSheet import TimeSheet
from Model.Team import Team
from Model.Work import Work
from Model.TeamMember import TeamMember
from datetime import datetime
from EMT_Model.WorkDayReport import WorkDayReport
from DB_Service.DataBaseUtils import (
    update_record_by_emp_and_work_id,
    delete_record_by_emp_and_work_id,
    template_builder,insert_new_work_record,
)
import uuid

from Configuration.Configure import get_db_connection

db = get_db_connection()

if 'TimeSheetDoc' not in db.list_collection_names():
    db.create_collection('TimeSheetDoc')
    tsCollection = db.TimeSheetDoc
else:
    tsCollection = db.TimeSheetDoc


def get_employee_work_hours_by_emp_id(emp_id):
    current_month = datetime.now().month
    current_year = datetime.now().year
    pipeline = [
        {'$match': {'year': str(current_year)}},
        {'$unwind': {'path': '$teams'}},
        {'$unwind': {'path': '$teams.members'}},
        {'$match': {'teams.members.email': emp_id}},
        {'$project': {'_id': 0}}
    ]

    result_sets = tsCollection.aggregate(pipeline)
    records = [rs for rs in result_sets]
    result = []
    try:
        for r in records:
            team = r['teams']
            member = team['members']
            works = member['works']
            for wk in works:
                if datetime.date(wk["date"]).month == current_month:
                    work = WorkDayReport(work_id=wk.get("work_id"), date=str(datetime.date(wk.get("date"))),
                                         tool=wk.get('tool'), task=wk.get('task'),
                                         status=wk.get('status'),
                                         comments=wk.get('comments'), hours_spent=wk.get('hours_spent'),
                                         task_type=wk.get('task_type'),
                                         ticket_system=wk.get('ticket_system'), ticket_id=wk.get('ticket_id'),
                                         client=wk.get('client')
                                         )
                    result.append(work)
    except Exception as e:
        print(e)
    return result


def json_serializer(obj):
    if isinstance(obj, datetime):
        return obj.isoformat()
    raise TypeError("Type not serializable")


@deprecated(reason="This function is deprecated and should only be used for adding fields in timesheet model.")
def adding_fields_db(file_path):
    employees = employee_details(file_path)
    result_sets = tsCollection.find({'branch': 'India', 'year': '2023'})
    data = [rs for rs in result_sets]
    for d in data:
        teams: List[Team] = []
        for team in d['teams']:
            # if team.get('name') == 'ONBOARDING' or team.get('name') == 'SUPPORT':
            #     members: List[TeamMember] = []
            #     for mem in team['members']:
            #         works: List[Work] = []
            #         for wrk in mem['works']:
            #             w = Work(work_id=str(uuid.uuid4()), ticket_id=wrk['ticket_id'], comments=wrk['comments'],
            #                      hours_spent=wrk['hours_spent'], tool=wrk['tool'], task=wrk['task'], date=wrk['date'],
            #                      task_type='Tool', ticket_system='Trello', status='Completed', client='')
            #             works.append(w)
            #         employee = employees.get(mem['email'])
            #         status = bool(employee)
            #         m = TeamMember(email=mem['email'], name=employee.get('name') if status else mem['name'],
            #                        code=employee.get('id') if status else mem['code'],
            #                        is_lead=mem['is_lead'], works=works, position='', employee_category='Support',
            #                        employment_status=status)
            #         members.append(m)
            # else:
            members: List[TeamMember] = []
            for mem in team['members']:
                works: List[Work] = []
                for wrk in mem['works']:
                    w = Work(work_id=str(uuid.uuid4()), ticket_id=wrk['ticket_id'], comments=wrk['comments'],
                             hours_spent=wrk['hours_spent'], tool=wrk['tool'], task=wrk['task'], date=wrk['date'],
                             task_type=wrk['task_type'], ticket_system='', status='', client='')
                    works.append(w)
                employee = employees.get(mem['email'])
                status = bool(employee)
                m = TeamMember(email=mem['email'], name=employee.get('name').strip() if status else mem['name'],
                               code=employee.get('id') if status else mem['code'],
                               is_lead=mem['is_lead'], works=works,
                               position=employee.get('position').strip() if status else '',
                               employee_category=employee.get('employee_type').strip() if status else '',
                               employment_status=status)
                members.append(m)
            t = Team(name=team['name'], members=members)
            teams.append(t)
        sheet = TimeSheet(branch='test', teams=teams, year=d['year'])
        print(sheet)
        # save_in_db(sheet, "test", sheet.year)


def insert_record(wdr: InsertionRequest, header):
    date = datetime.strptime(wdr.date, '%Y-%m-%d')
    yr = str(date.year)
    data = tsCollection.find_one({"branch": header.get('branch'), "year": yr})

    if not bool(data):
        template_builder(header, yr)

    if wdr.work_id is not None and wdr.work_id.strip() != "":
        wrk = Work(work_id=wdr.work_id, comments=wdr.comments, ticket_id=wdr.ticket_id, hours_spent=str(wdr.hours_spent)
                   , date=date, task=wdr.task, tool=wdr.tool, status=wdr.status, ticket_system=wdr.ticket_system
                   , task_type=wdr.task_type, client=wdr.client)
        return update_record_by_emp_and_work_id(wrk, header)
    else:
        wrk = Work(work_id=str(uuid.uuid4()), comments=wdr.comments, ticket_id=wdr.ticket_id
                   , hours_spent=str(wdr.hours_spent)
                   , date=date, task=wdr.task, tool=wdr.tool, status=wdr.status, ticket_system=wdr.ticket_system
                   , task_type=wdr.task_type, client=wdr.client)
        return insert_new_work_record(wrk, header, yr)


def delete_record(ids: DeletionRequest, header):
    date = datetime.strptime(ids.date, '%Y-%m-%d')
    return delete_record_by_emp_and_work_id(ids.work_id, header, str(date.year))


def employee_details(file_path):
    df = pd.read_excel(file_path)
    emp_dict = {}
    data = df.to_dict(orient='records')
    for emp in data:
        emp_dict[emp['Official E-Mail ID'].lower()] = {
            "id": emp['Employee ID'],
            "name": emp['Name of the Employee'],
            "position": emp['Job Title '],
            "employee_type": emp['Department ']
        }
    return emp_dict
