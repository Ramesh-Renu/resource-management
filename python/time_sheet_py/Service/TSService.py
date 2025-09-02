import sys
import math
import traceback
from io import BytesIO
import pandas as pd
import uuid

import traceback
from typing import Any
from Model.Any import TSModel
from fastapi import UploadFile
from openpyxl.reader.excel import load_workbook
from starlette.responses import JSONResponse

from Model.Request import Root
from Model.TimeSheet import TimeSheet as ts
from Model.Team import Team
from Model.Work import Work
from Model.TeamMember import TeamMember
from Model.Response import Response as res
from itertools import groupby
import datetime
from Model.UpdateRequest import Update

from Configuration.Configure import get_db_connection
from typing import List

db = get_db_connection()
c_year = datetime.date.today().year

if 'TimeSheetDoc' not in db.list_collection_names():
    db.create_collection('TimeSheetDoc')
    tsCollection = db.TimeSheetDoc
else:
    tsCollection = db.TimeSheetDoc

dict_of_months = {"": "0",
                  "JAN": [1, 2],
                  "FEB": [2, 3],
                  "MAR": [3, 4],
                  "APR": [4, 5],
                  "MAY": [5, 6],
                  "JUN": [6, 7],
                  "JUL": [7, 8],
                  "AUG": [8, 9],
                  "SEP": [9, 10],
                  "OCT": [10, 11],
                  "NOV": [11, 12],
                  "DEC": [12, 1]}


def build_model(excel_record_obj: dict, mapped_records: List[ts], branch: str, year: str):
    root_data = next((r for r in mapped_records if r.branch == branch), None)
    if root_data is None:
        nb = ts(branch, [], year)
        mapped_records.append(nb)
        build_model(excel_record_obj, mapped_records, branch, year)
    else:
        dept = next((t for t in root_data.teams if t.name == excel_record_obj.get("Department")), None)
        if dept is None:
            dept = Team(excel_record_obj.get("Department"), [])
            root_data.teams.append(dept)
            build_model(excel_record_obj, mapped_records, branch, year)
        else:
            emp = next((e for e in dept.members if e.email == excel_record_obj.get("EmployeeMail")), None)
            if emp is None:
                member = TeamMember( email=excel_record_obj.get("EmployeeMail"),
                                    name=(excel_record_obj.get("EmployeeMail")).split("@")[0],
                                    code=excel_record_obj.get("EmployeeId"),
                                    is_lead=False if excel_record_obj.get("Lead") is None else (
                                        True if excel_record_obj.get("Lead").lower() == "Yes" else False),
                                    works=[], employee_category= '', position='', employment_status=True)
                dept.members.append(member)
                build_model(excel_record_obj, mapped_records, branch, year)
            else:
                emp.works.append(
                    Work(date=excel_record_obj.get('Date'), task=excel_record_obj.get('Task'),
                         tool=str(excel_record_obj.get('Tool/Project')).upper().strip(),
                         ticket_id=excel_record_obj.get('TicketId'), hours_spent=excel_record_obj.get('HoursSpent'),
                         comments=excel_record_obj.get('Comments'),
                         client='', task_type='',
                         status='Completed', work_id=str(uuid.uuid4()),
                         ticket_system=''
                    )
                )


def save_in_db(mapped_record: ts, branch: str, year: str):
    query = {"branch": branch,"year": year}
    from_branch = tsCollection.find_one(query)
    if from_branch is not None:
        bulk_insert_teams = []
        for t in mapped_record.teams:
            current_team: List[Team] = list(filter(lambda team: team["name"] == t.name, from_branch["teams"]))
            if len(current_team) > 0:
                bulk_insert_mems = []
                for mem in t.members:
                    members: List[TeamMember] = list(
                        filter(lambda m: m["email"] == mem.email, current_team[0]["members"]))
                    if len(members) > 0:
                        # for m in mem.works:
                        #     if any([
                        #         w.get("date") == m.date and w.get("tool") == m.tool and w.get("task") == m.task
                        #         for w in members[0]["works"]
                        #     ]):
                        #         update_data(m.to_dict(), mem.email, current_team[0]["name"])
                        tsCollection.update_one(
                            {"branch": branch, "year":year,"teams.name": current_team[0]["name"],
                             "teams.members.email": members[0]["email"]},
                            {"$push": {"teams.$[].members.$[member].works": {"$each": [m.to_dict() for m in mem.works
                                                                                       if not any([
                                    w.get("date") == m.date and w.get("tool") == m.tool and w.get("task") == m.task
                                    for w in members[0]["works"]
                                ])
                                                                                       ]
                                                                             }}},
                            array_filters=[{"member.email": members[0]["email"]}],
                            upsert=True
                        )
                    else:
                        bulk_insert_mems.append(mem)
                if len(bulk_insert_mems) > 0:
                    tsCollection.update_one(
                        {"branch": branch,  "year":year, "teams.name": current_team[0]["name"]},
                        {"$push": {"teams.$.members": {"$each": [m.to_dict() for m in bulk_insert_mems]}}}
                    )
            else:
                bulk_insert_teams.append(t)
        if len(bulk_insert_teams) > 0:
            tsCollection.update_one(query, {"$push": {"teams": {"$each": [t.to_dict() for t in bulk_insert_teams]}}})
    else:
        tsCollection.insert_one(mapped_record.to_dict())


def query_pipeline(query_fields: dict, filter_query: dict):
    query_fields['year'] = {"$year": "$teams.members.works.date"}
    pipeline = [
        {"$unwind": "$teams"},
        {"$unwind": "$teams.members"},
        {"$unwind": "$teams.members.works"},
        {"$match": filter_query},
        {
            "$group": {
                "_id": query_fields,
                "total_hours": {"$sum": "$teams.members.works.hours_spent"}
            }
        },
        {
            "$project": {
                "_id": 0,
                "month": {
                    "$let": {
                        "vars": {
                            "monthInString": ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct",
                                              "Nov", "Dec"]
                        },
                        "in": {
                            "$arrayElemAt": ["$$monthInString", "$_id.month"]
                        }
                    }
                },
                "root": "$_id.branch",
                "team": "$_id.team",
                "member": "$_id.member",
                "year": "$_id.year",
                "tool": "$_id.tool",
                "total_hours": 1
            }
        }
    ]
    result_sets = tsCollection.aggregate(pipeline)
    result = [rs for rs in result_sets]
    return result


def query_builder(request: Root):
    query = None
    filter_query = None
    months = []

    if request.root_name == "member":
        if request.parent.parent is not None:
            query = {
                "month": {"$month": "$teams.members.works.date"},
                "branch": "$branch",
                "team": "$teams.name",
                "member": "$teams.members.name"
            }
            filter_query = {
                "branch": request.parent.parent.root_value,
                "teams.name": request.parent.root_value,
                "teams.members.name": request.root_value
            }
    elif request.root_name == "team":
        if request.parent is not None:
            query = {
                "month": {"$month": "$teams.members.works.date"},
                "branch": "$branch",
                "team": "$teams.name"
            }
            filter_query = {
                "branch": request.parent.root_value,
                "teams.name": request.root_value
            }
    elif request.root_name == "branch":
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "branch": "$branch",
        }
        filter_query = {
            "branch": request.root_value
        }
    elif request.root_name == "all_branch":
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "branch": "$branch",
        }
        filter_query = {}
    elif request.root_name == "all_team":
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "branch": "$branch",
            "team": "$teams.name"
        }
        filter_query = {
            "branch": request.parent.root_value} if request.parent.root_value is not None and request.parent.root_value != "" else {}
    elif request.root_name == "all_tool" and request.parent is not None and request.parent.parent is not None:
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "branch": "$branch",
            "team": "$teams.name",
            "tool": "$teams.members.works.tool"
        }
        filter_query = {"branch": request.parent.parent.root_value, "teams.name": request.parent.root_value}
    elif request.root_name == "all_tool" and request.parent is not None:
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "branch": "$branch",
            "tool": "$teams.members.works.tool"
        }
        filter_query = {
            "branch": request.parent.root_value} if request.parent.root_value is not None and request.parent.root_value != "" else {}
    elif request.root_name == "all_tool":
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "tool": "$teams.members.works.tool"
        }
        filter_query = {}
    elif request.root_name == "all_member":
        query = {
            "month": {"$month": "$teams.members.works.date"},
            "branch": "$branch",
            "team": "$teams.name",
            "member": "$teams.members.name"
        }
        filter_query = {"branch": request.parent.parent.root_value, "teams.name": request.parent.root_value}
    else:
        query = {
            "month": {"$month": "$teams.members.works.date"}
        }
        filter_query = {}
    # query['year'] = request.year if bool(request.year) else  str(datetime.datetime.now().year)
    datum = query_pipeline(query, filter_query)

    if request.root_name == "all_branch":
        return group_by(datum, 'root', 'year')
    elif request.root_name == "all_team":
        result = group_by(datum, 'team', 'year')
        return result
    elif request.root_name == "all_tool":
        result = group_by(datum, 'tool', 'year')
        return result
    elif request.root_name == "all_member":
        return group_by(datum, 'member', 'year')

    for emp in datum:
        if emp["year"] == c_year:
            months.append({"name": emp["month"], "hours_spent": emp["total_hours"]})
    response = res(request.root_value, months, c_year.__str__())

    return response


def get_work_hrs(request: Root):
    year = c_year if (request.year == 0 or request.year is None) else request.year
    pipeline = [
        {"$unwind": "$teams"},
        {"$unwind": "$teams.members"},
        {"$unwind": "$teams.members.works"},
        {"$project": {
            "_id": 0,
            "branch": 1,
            "team": "$teams.name",
            "member": "$teams.members.email",
            "tool": "$teams.members.works.tool",
            "ticket_id": "$teams.members.works.ticket_id",
            "hours_spent": "$teams.members.works.hours_spent",
            "date": "$teams.members.works.date",
            "task": "$teams.members.works.task",
            "month": {
                "$let": {
                    "vars": {
                        "monthInString": ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct",
                                          "Nov", "Dec"]
                    },
                    "in": {
                        "$arrayElemAt": ["$$monthInString", {"$month": "$teams.members.works.date"}]
                    }
                }
            },
            "year": {"$year": "$teams.members.works.date"}
        }
        }
    ]
    result_sets = tsCollection.aggregate(pipeline)
    gg_parent = request.parent.parent.parent.root_value
    g_parent = request.parent.parent.root_value
    parent = request.parent.root_value
    child = request.root_value
    out_put = [rs for rs in result_sets if rs['year'] == year]
    if gg_parent != '':
        out_put = [rs for rs in out_put if rs['branch'].lower() == gg_parent.lower()]
    if g_parent != '':
        out_put = [rs for rs in out_put if rs['team'].lower() == g_parent.lower()]
    if parent != '':
        out_put = [rs for rs in out_put if rs['member'].lower() == parent.lower()]
    if child != '':
        out_put = [rs for rs in out_put if
                   rs['tool'].lower() == child.lower() and rs['tool'].lower() != 'Leave'.lower()]

    result = group_by_key(out_put, request.grp_key, year)
    return result


def get_all_products():
    pipeline = [
        {"$unwind": "$teams"},
        {"$unwind": "$teams.members"},
        {"$unwind": "$teams.members.works"},
        {"$project": {
            "_id": 0,
            "branch": 1,
            "team": "$teams.name",
            "member": "$teams.members.email",
            "tool": "$teams.members.works.tool",
            "ticket_id": "$teams.members.works.ticket_id",
            "hours_spent": "$teams.members.works.hours_spent",
            "date": "$teams.members.works.date",
            "task": "$teams.members.works.task",
            "month": {
                "$let": {
                    "vars": {
                        "monthInString": ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct",
                                          "Nov", "Dec"]
                    },
                    "in": {
                        "$arrayElemAt": ["$$monthInString", {"$month": "$teams.members.works.date"}]
                    }
                }
            },
            "year": {"$year": "$teams.members.works.date"}
        }
        }
    ]
#         [
#     {
#         '$unwind': {
#             'path': '$teams'
#         }
#     }, {
#         '$unwind': {
#             'path': '$teams.members'
#         }
#     }, {
#         '$unwind': {
#             'path': '$teams.members.works'
#         }
#     }, {
#         '$project': {
#             '_id': 0,
#             'branch': 1,
#             'team': '$teams.name',
#             'member': '$teams.members.email',
#             'tool': '$teams.members.works.tool',
#             'ticket_id': '$teams.members.works.ticket_id',
#             'hours_spent': '$teams.members.works.hours_spent',
#             'date': '$teams.members.works.date',
#             'task': '$teams.members.works.task',
#             'month': {
#                 '$let': {
#                     'vars': {
#                         'monthInString': [
#                             '', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
#                         ]
#                     },
#                     'in': {
#                         '$arrayElemAt': [
#                             '$$monthInString', {
#                                 '$month': '$teams.members.works.date'
#                             }
#                         ]
#                     }
#                 }
#             },
#             'year': {
#                 '$year': '$teams.members.works.date'
#             }
#         }
#     }, {
#         '$group': {
#             '_id': {
#                 'tool': '$tool',
#                 'team': '$team'
#             },
#             'fieldN': {
#                 '$sum': '$hours_spent'
#             }
#         }
#     }
# ]
    result_sets = tsCollection.aggregate(pipeline)
    df = pd.DataFrame(result_sets)
    grp_by_tools = df.groupby('tool')
    responses = []
    for tool_key, tool_value in grp_by_tools:
        response = []
        for team_key, team_value in tool_value.groupby('team'):
            months = []
            for year_key, year_value in team_value.groupby('year'):
                for month_key, month_value in year_value.groupby('month'):
                    sum = month_value.aggregate({"hours_spent":"sum"}).iloc[0]
                    months.append({"name": month_key, "hours_spent": int(sum)})
                team = {"root_value": team_key, "months": months,"year": year_key}
            response.append(team)
        tool = {"info": response, "tool": tool_key}
        responses.append(tool)
    return responses


def update_data(work_obj: Work, email: str, team_name: str):
    tsCollection.update_one({
        "teams.name": team_name,
        "teams.members.email": email,
        "teams.members.works.date": work_obj["date"],
        "teams.members.works.tool": work_obj["tool"]
    },
        {
            "$set": {
                "teams.$[team].members.$[member].works.$[work]": work_obj
            }
        },
        array_filters=[
            {"team.name": team_name},
            {"member.email": email},
            {"work.date": work_obj["date"], "work.tool": work_obj["tool"]}
        ]
    )


def group_by_key(datum: list, filter_by_type: str, year):
    try:
        response_list = []
        if filter_by_type != '' and filter_by_type.lower() != 'leave':
            datum = [rs for rs in datum if rs['tool'].lower() != 'leave']
            datum.sort(key=lambda x:
            str(x[filter_by_type]).lower().replace(' ', '') if filter_by_type == 'tool' else x[filter_by_type])
            for key_1, group in groupby(datum, key=lambda x:
            str(x[filter_by_type]).lower().replace(' ', '') if filter_by_type == 'tool' else x[filter_by_type]):
                month_list = []
                get_key = ''
                for g in group:
                    count = 1
                    month_list.append(g)
                    if count == 1:
                        get_key = g[filter_by_type]
                        count += 1
                month_list.sort(key=lambda x: x['month'])
                response = res(get_key,
                               [{"name": key_2, "hours_spent": sum(int(s['hours_spent']) for s in group_1)} for key_2,
                               group_1 in groupby(month_list, key=lambda x: x['month'])], year)
                response_list.append(response)
        elif filter_by_type.lower() == 'leave':
            datum = [rs for rs in datum if rs['tool'].lower() == 'leave']
            datum.sort(key=lambda x: x['member'])
            for key_1, group in groupby(datum, key=lambda x: x['member']):
                month_list = []
                for g in group: month_list.append(g)
                month_list.sort(key=lambda x: x['month'])
                response = res(key_1,
                               [{"name": key_2, "no_of_days": len([le for le in group_1])} for key_2,
                               group_1 in groupby(month_list, key=lambda x: x['month'])], year)
                response_list.append(response)
        else:
            datum.sort(key=lambda x: x['month'])
            month_list = []
            for key_1, group in groupby(datum, key=lambda x: x['month']):
                month_list.append({"name": key_1, "hours_spent": sum(int(s['hours_spent']) for s in group)})
            response_list.append(res('', month_list, year))
    except Exception as e:
        # Get the line number where the exception occurred
        _, _, tb = sys.exc_info()
        lineno = traceback.extract_tb(tb)[-1][1]

        # Build a clear error message
        error_message = f"Error on line {lineno}: {str(e)}"
        return {"error": error_message}
    return response_list


def group_by(datum: list, filter_by_type: str, year: str):
    response_list = []
    for (name, yr), group in groupby(sorted(datum, key=lambda x: (x[filter_by_type], x[year])),
                                     key=lambda x: (x[filter_by_type], x[year])):
        response = res(name, [{"name": g["month"], "hours_spent": g["total_hours"]} for g in group], yr)
        if yr == c_year:
            response_list.append(response)
    return response_list


def find_ts_by_branch(name: str):
    query = {"branch": name}
    result = tsCollection.find_one(query)

    if result is not None:
        return result
    else:
        time_sheet = ts(name, [])
        tsCollection.insert_one(time_sheet.__dict__)
        find_ts_by_branch(name)


def find_team_by_name(teams: List[Team], name: str):
    team_obj = [team for team in teams if team.name == name]
    if len(team_obj) > 0:
        return team_obj[0]
    else:
        teams.append(Team(name, []))
        find_team_by_name(teams, name)


def find_member_by_email(members: List[TeamMember], mem: TeamMember):
    mem_obj = [member for member in members if member.email == mem.email]
    if len(mem_obj) > 0:
        return mem_obj[0]
    else:
        members.append(mem)
        find_member_by_email(members, mem)


def get_flatten_list():
    projection = {'teams.members.works.comments': 0, '_id': 0}
    result_sets = tsCollection.find({}, projection)
    return [rs for rs in result_sets]


def insert_and_update_by_color(file: UploadFile):
    collected_data_without_color_rs = []
    excel_records: List[ts] = []
    try:
        file_content = file.file.read()
        branch = file.filename.split('_')[0]
        year = file.filename.split('_')[3].split('.')[0]
        bytes_io = BytesIO(file_content)
        workbook = load_workbook(bytes_io)

        worksheet = workbook['Daily_TaskSheet']
        target_color = 'FFFFFF00'
        header_row = [cell.value for cell in worksheet[1]]

        filtered_rows_by_color = []
        collected_data_without_color = []
        for row in worksheet.iter_rows():
            for cell in row:
                collected_data_without_color.append([cell.value for cell in row])
                if cell.fill.start_color.rgb == target_color:
                    filtered_rows_by_color.append([cell.value for cell in row])
                    break
                break
        filtered_dict_list = []
        for idx, row in enumerate(collected_data_without_color):
            if idx != 0:
                row_dict = dict(zip(header_row, row))
                collected_data_without_color_rs.append(row_dict)
        for row in filtered_rows_by_color:
            row_dict = dict(zip(header_row, row))
            filtered_dict_list.append(row_dict)
        workbook.close()
        filtered_dict_list = filtered_list(filtered_dict_list)
        collected_data_without_color_rs = filtered_list(collected_data_without_color_rs)
        for dat_obj in collected_data_without_color_rs:
            build_model(dat_obj, excel_records, branch)
        for record in excel_records:
            try:
                save_in_db(record, branch, year)
            except Exception as e:
                print(traceback.format_exc())
                return {"error": str(e)}
        for ts_obj in filtered_dict_list:
            work: Work = Work(ts_obj['Date'], ts_obj['Task'], ts_obj['Tool/Project'],
                              ts_obj['TicketId'], ts_obj['HoursSpent'], ts_obj['Comments'])
            update_data(work.to_dict(), ts_obj['EmployeeMail'], ts_obj['Department'])
    except Exception as e:
        print(traceback.format_exc())
        print({"error": str(e)})


def nan_to_number(value: float):
    return 0 if math.isnan(value) else float(value)


def nan_to_str(value: str):
    return '' if value.__str__() == 'nan' else str(value)


def nan_to_number_1(value: float):
    return 0 if value is None else float(value)


def nan_to_str_1(value: str):
    return '' if value is None else str(value)


def filtered_list(data_list: List[dict]):
    final_list = []
    for ts_obj in data_list:
        ts_obj['EmployeeId'] = nan_to_number_1(ts_obj['EmployeeId'])
        ts_obj['HoursSpent'] = nan_to_number_1(ts_obj['HoursSpent'])
        ts_obj['EmployeeMail'] = nan_to_str_1(ts_obj['EmployeeMail']).lower()
        ts_obj['Tool/Project'] = nan_to_str_1(ts_obj['Tool/Project']).upper().strip()
        ts_obj['TicketId'] = nan_to_str_1(ts_obj['TicketId'])
        ts_obj['Task'] = nan_to_str_1(ts_obj['Task']).strip()
        ts_obj['Comments'] = nan_to_str_1(ts_obj['Comments']).strip()
        if ts_obj['EmployeeId'] != 0 and ts_obj['EmployeeMail'] != '' \
                and ts_obj['Date'] is not None and ts_obj['Tool/Project'] != '':
            ts_obj['Department'] = str(ts_obj['Department']).upper().strip()
            final_list.append(ts_obj)
    return final_list


def remove_works_by_month(month: str, year: int):
    try:
        filter_query = {}
        if month.upper() == 'DEC':
            remove_query = {"$pull": {"teams.$[].members.$[].works": {
                "date": {"$gte": datetime.datetime(year, dict_of_months[month.upper()][0], 1),
                         "$lt": datetime.datetime(year + 1, dict_of_months[month.upper()][1], 1)}}}}
        else:
            remove_query = {"$pull": {"teams.$[].members.$[].works": {
                "date": {"$gte": datetime.datetime(year, dict_of_months[month.upper()][0], 1),
                         "$lt": datetime.datetime(year, dict_of_months[month.upper()][1], 1)}}}}
        tsCollection.update_one(filter_query, remove_query)
        return 'Success'
    except Exception as e:
        return e.__traceback__

def delete_by_key(req: Update):
    try:
        filter_query = {}
        remove_query = {}
        arr_filters = []

        if req.update_key.lower() == 'branch':
            remove_query = {'branch': req.branch}
            tsCollection.delete_one(remove_query)
            return 'Success'
        elif req.update_key.lower() == 'team':
            fil = {'branch': req.branch}
            remove_query = {'$pull': {'teams':{'name':req.team_name}}}
        elif req.update_key.lower() == 'member':
            fil = {'branch': req.branch}
            remove_query = {'$pull': {'teams.$[].members':{'email': req.member_email}}}
        elif req.update_key.lower() == 'tool':
            if req.branch is not None and req.branch != '':
                filter_query['branch'] = req.branch
                remove_query = {'$pull': {'teams.$[].members.$[].works': {'tool': req.tool}}}
                if req.team_name is not None and req.branch != '':
                    arr_filters = [{'team.name': req.team_name}]
                    remove_query = {'$pull': {'teams.$[team].members.$[].works': {'tool': req.tool}}}
            elif req.member_email is not None and req.member_email != '':
                arr_filters = [{'mem.email': req.member_email}]
                remove_query = {'$pull': {'teams.$[].members.$[mem].works': {'tool': req.tool}}}
        else:
            return JSONResponse(status_code=417, content= 'Invalid update_key field value')
        tsCollection.update_one(filter_query,remove_query,array_filters=arr_filters)
        return 'Success'
    except Exception as e:
        return str(e)


def remove_unsupported_date_formate(request:TSModel):
    try:
      for team in request.teams:
          for member in team['members']:
              works = []
              for wrk in member['works']:
                  if 'date_wrong' not in wrk:
                      works.append(wrk)
              member['works'] = works
      return request
    except Exception as e:
        return str(e)
