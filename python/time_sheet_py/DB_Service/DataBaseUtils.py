from datetime import datetime, timedelta

from Configuration.Configure import get_db_connection
from EMT_Model.WorkDayReport import WorkDayReport
from Model.Work import Work
from Model.TimeSheet import TimeSheet
from Model.Team import Team
from Model.TeamMember import TeamMember
from fastapi.responses import JSONResponse
from fastapi import HTTPException

db = get_db_connection()

if 'TimeSheetDoc' not in db.list_collection_names():
    db.create_collection('TimeSheetDoc')
    tsCollection = db.TimeSheetDoc
else:
    tsCollection = db.TimeSheetDoc

if 'ProjectsORTools' not in db.list_collection_names():
    db.create_collection('ProjectsORTools')
    projects_or_tools = db.ProjectsORTools
    projects_or_tools.insert_one({'projects': [
        "RESOURCE MANAGEMENT",
        "REPORTHUB",
        "INTERNAL",
        "SUBSCRIPTION CENTER",
        "OPIFEX",
        "SUPPORT SYSTEM",
        "EMPLOYEE MANAGEMENT",
        "EMAIL TEMPLATE",
        "IR TOOLS",
        "IR WEBSITE TEMPLATE",
        "WISE",
        "SHARE SERIES",
        "IR TOOLS REVAMP",
        "COMMON COMPONENT",
        "EMPLOYEE MANAGEMENT",
        "XBRL-JAPAN",
        "XBRL-EUROPE",
        "MENA EXCEL PARSER",
        "XBRL - SIMPLE DATASET",
        "XBRL DATA POOL",
        "XBRL ONE VIEW REPORT VIEWER",
        "POC - EDGER RENDERER",
        "IPO EXCHANGE",
        "MENA CONTACT INFORMATION",
        "EARNINGS CALENDAR",
        "MENA CRAWLER",
        "KEYWORD ANALYZER APPLICATION",
        "PRESS RELEASES ADJUSTED",
        "MAJOR SHAREHOLDERS",
        "FEEDER SERVICE",
        "PRESS RELEASES",
        "TOTAL SHAREHOLDER RETURN",
        "MARKET OVERVIEW",
        "MARKET PULSE",
        "SHARE GRAPH V3",
        "INVESTMENT CALCULATOR V3",
        "LATEST SHARE TRADES",
        "TWITTER BOT",
        "BUNDLE TOOL",
        "DIVIDENDS API",
        "SELF SERVICE",
        "SELF SERVICE PORTAL",
        "OTHAIM UNCLAIMED DIVIDENDS",
        "AZURE TICKER",
        "UNCLAIMED DIVIDEND",
        "RSS FEED ENGINE",
        "STT NEWS FEED",
        "DIRECTORY MONITOR",
        "EMAIL SIGNATURE",
        "XBRL FEED ENGINE",
        "RNS NEWS MAPPING",
        "NEWS FEED",
        "NEWS MAPPING",
        "XBRL SERVICE",
        "RNS",
        "SUPPORT DECK",
        "IR APP V3",
        "IR APP V2.5",
        "EE TOOLS",
        "REPORTHUB COLLOBORATION",
        "WEB AUTOMATION",
        "SCROLLING TICKER",
        "SHARE PRICE LOOKUP",
        "FINANCIAL CALENDAR 2",
        "SHARE PRICE LOOKUP V.2",
        "SUBSCRIPTION CENTER 2",
        "ANALYST CONSENSUS",
        "INVESTMENT CALCULATOR",
        "FRAGULIZER",
        "ALL MAJOR TOOLS",
        "FINANCIAL CALENDAR",
        "UI PATH",
        "IR APP V2",
        "IR WEBSITE",
        "LATEST SHARE TRADES V.3",
        "WEBSITE TEMPLATES",
        "DESIGN SYSTEM",
        "IR  WEBSITE TEMPLATE",
        "SALES PRESENTATION",
        "EUROLAND NEW WEBSITE",
        "COMPANY PRESENTATION",
        "EUROLAND STOCKS PORTAL",
        "EUROLAND IGS VISION",
        "IR APP V3 MILAHA",
        "STG IRAPP V3",
        "EUROLAND IGS",
        "WECHAT MINI PROGRAM",
        "EUROLAND WEBSITE",
        "CONCIERGE EMAIL TEMPLATES",
        "WEBSITE",
        "ONBOARDING",
        "MAINTENANCE",
        "IGS",
        "IRM",
        "REVAMP TOOLS",
        "FLIPBOOK",
        "WEBPAGE",
        "ANNUAL REPORT",
        "SMS ALERT",
        "ACCESS REPORT",
        "EMAIL ALERTS",
        "ANALYST",
        "FINANCIAL CALENDAR TICKER",
        "IRM MEETING REQUEST",
        "IR CALENDAR",
        "SUSTAINABILITY IAT",
        "SUSTAINABILITY TOOL",
        "FINANCIAL CALENDAR TICKER",
        "BUNDLE",
        "OPIFEX IR TOOLS",
        "SHARE PRICE ALERT",
        "SHARE PRICE LOOKUP ALERT",
        "MAJOR SHAREHOLDERS RETRUN",
        "COMPANY ANNOUNCEMENTS TICKER",
        "SHAREPRICE LOOKUP"
    ], 'tools': [
        "Company Announcements",
        "Financial Calendar",
        "News Release Management",
        "Subscription Center",
        "Share Alerts",
        "Market Overview ",
        "IR Meeting Request Tool",
        "Interactive Analysis Tool",
        "WhatsApp bot",
        "HTML Report",
        "Factsheet",
        "Market Pulse",
        "Major Shareholders",
        "Management Transactions",
        "Investment Calculator",
        "Share Price Lookup",
        "Currency Converter",
        "Share Graph",
        "Latest Share Trade",
        "Share Series",
        "Ticker",
        "Total shareholder return",
        "Analyst Consensus ",
        "Fragulizer",
        "MYIRApp",
        "MYIRChat",
        "Miniprogram"
    ]})
else:
    projects_or_tools = db.ProjectsORTools

# if 'TimeSheetTemplate' not in db.list_collection_names():
#     db.create_collection('TimeSheetTemplate')
#     tsTemplate = db.TimeSheetTemplate
# else:
#     tsTemplate = db.TimeSheetTemplate

view_pipeline = [
    {
        '$unwind': {
            'path': '$teams'
        }
    }, {
        '$unwind': {
            'path': '$teams.members'
        }
    }, {
        '$unwind': {
            'path': '$teams.members.works'
        }
    }, {
        '$project': {
            '_id': 0,
            'branch': 1,
            'team': '$teams.name',
            'employee_id': '$teams.members.code',
            'name': '$teams.members.name',
            'date': '$teams.members.works.date',
            'tool': '$teams.members.works.tool',
            'task': '$teams.members.works.task',
            'ticket_id': '$teams.members.works.ticket_id',
            'hours_spent': '$teams.members.works.hours_spent',
            'comments': '$teams.members.works.comments',
            'year': 1,
            'status': '$teams.members.works.status',
            'task_type': '$teams.members.works.task_type',
            'ticket_system': '$teams.members.works.ticket_system',
            'work_id': '$teams.members.works.work_id',
            'client': '$teams.members.works.client',
            'email': '$teams.members.email'
        }
    }
]

if 'UnifiedTimeSheetView' not in db.list_collection_names():
    db.command('create', 'UnifiedTimeSheetView', viewOn='TimeSheetDoc', pipeline=view_pipeline)
    unified_timesheet_view = db.UnifiedTimeSheetView
else:
    unified_timesheet_view = db.UnifiedTimeSheetView


def update_record_by_emp_and_work_id(wrk: Work, header):
    result = tsCollection.update_one(
        filter={"year": str(wrk.date.year),
                "branch": header.get('branch'),
                "teams.members.email": header.get('mail')},
        update={"$set": {"teams.$[team].members.$[member].works.$[work]": wrk.to_dict()}},
        array_filters=[
            {"team.name": header.get('team')},
            {"member.email": header.get('mail')},
            {"work.work_id": wrk.work_id}
        ])
    if result.modified_count > 0:
        return JSONResponse(status_code=201, content={"status": 201, "message": "successfully created"})
    else:
        rs = tsCollection.find({'teams.members.email': header.get('mail')})
        rs = [r for r in rs]
        if bool(rs):
            return JSONResponse(status_code=200, content={"status": 200, "message": "No change found"})
        return JSONResponse(status_code=404, content={"status": 404, "message": "Employee Id is not found"})


def insert_new_record(wrk: Work, header, count):
    result = tsCollection.update_one(
        filter={"year": str(wrk.date.year),
                "branch": header.get('branch'),
                "teams.members.email": header.get('mail')},
        update={"$push": {"teams.$[team].members.$[member].works": wrk.to_dict()}},
        array_filters=[
            {"team.name": header.get('team')},
            {"member.email": header.get('mail')}
        ]
    )
    if result.modified_count > 0:
        return JSONResponse(status_code=201, content={"status": 201, "message": "successfully created"})
    else:
        rs = tsCollection.find({'teams.members.email': header.get('mail')})
        rs = [r for r in rs]
        if not bool(rs):
            print('Configuring New Employee')
            insert_count = insert_new_employee(header, wrk, count)
            if insert_count > 5:
                raise HTTPException(status_code=500, detail='recursion error.')
            return insert_new_record(wrk, header, insert_count)


def insert_new_work_record(wrk: Work, header, year: str):
    team_mem = TeamMember(name=header.get('name'), email=header.get('mail'), is_lead=False,
                          works=[], code=header.get('employee_id'),
                          position=header.get('position'), employment_status=True,
                          employee_category=header.get('employee_category')
                          )
    team = Team(name=header.get('team'), members=[team_mem])
    team_query = {
        "branch": header.get('branch'),
        "teams": {
            "$elemMatch": {
                "name": team.name
            }
        },
        "year": year
    }
    team_exists = tsCollection.find_one(team_query) is not None
    if not team_exists:
        insert_team(header, year, team)
    else:
        member_query = {
            "branch": header.get('branch'),
            "teams.name": team.name,
            "teams.members": {
                "$elemMatch": {
                    "email": team_mem.email
                }
            },
            "year": year
        }
        member_exists = tsCollection.find_one(member_query) is not None
        if not member_exists:
            insert_team_member(header, year, team_mem)
    result = tsCollection.update_one(
        filter={"year": str(wrk.date.year),
                "branch": header.get('branch'),
                "teams.members.email": header.get('mail')},
        update={"$push": {"teams.$[team].members.$[member].works": wrk.to_dict()}},
        array_filters=[
            {"team.name": header.get('team')},
            {"member.email": header.get('mail')}
        ]
    )
    if result.modified_count > 0:
        return JSONResponse(status_code=201, content={"status": 201, "message": "successfully created"})
    else:
        return JSONResponse(status_code=200, content={"status": 200, "message": "no changes"})


def insert_new_employee(inputs, report: Work, count):
    tm = TeamMember(employee_category=inputs.get('employee_category'), position=inputs.get('position'),
                    employment_status=inputs.get('employment_status'), is_lead=False, works=[],
                    email=inputs.get('email'), name=inputs.get('name'), code=inputs.get('employee_id'))
    tsCollection.update_one(
        filter={"year": str(report.date.year),
                "branch": inputs.get('branch')
                },
        update={"$push": {"teams.$[team].members": tm.to_dict()}},
        array_filters=[
            {"team.name": inputs.get('team')}
        ])
    return count + 1


def delete_record_by_emp_and_work_id(w_id, header, year: str):
    try:
        result = tsCollection.update_one(
            filter={"teams.members.email": header.get('mail'), "year": year},
            update={"$pull": {"teams.$[team].members.$[member].works": {"work_id": w_id}}},
            array_filters=[
                {"team.name": header.get('team')},
                {"member.email": header.get('mail')}
            ]
        )
        if result.modified_count > 0:
            return JSONResponse(status_code=201, content={"status": 200, "message": "successfully deleted"})
        else:
            return JSONResponse(status_code=404, content={"status": 404, "message": "Not found"})
    except Exception as e:
        print(str(e))


def get_all_tools():
    pipeline = [
        {
            '$unwind': {'path': '$teams'}
        }, {
            '$unwind': {'path': '$teams.members'}
        }, {
            '$unwind': {'path': '$teams.members.works'}
        }, {
            '$project': {'_id': 0, 'tool': '$teams.members.works.tool'}
        }
    ]
    result_set = tsCollection.aggregate(pipeline)
    data = [rs for rs in result_set]
    result = []
    for d in data:
        if d['tool'] not in result:
            result.append(d['tool'])
    return result


def template_builder_test(inputs, year: str):
    previous_year = int(year) - 1
    result_sets = tsCollection.find({"branch": inputs.get('branch'), "year": str(previous_year)})
    records = [rs for rs in result_sets]
    sheet = records[0]
    teams = []
    for team in sheet['teams']:
        members = []
        for member in team['members']:
            team_mem = TeamMember(name=member.get('name'), email=member.get('email'), is_lead=member.get('is_lead'),
                                  works=[], code=member.get('code'),
                                  position=member.get('position'), employment_status=member.get('employment_status'),
                                  employee_category=member.get('employee_category')
                                  )
            members.append(team_mem)
        team_obj = Team(name=team['name'], members=members)
        teams.append(team_obj)
    ts = TimeSheet(branch=inputs.get('branch'), year=year, teams=teams)
    tsCollection.insert_one(ts.to_dict())


def template_builder(inputs, year: str):
    teams = []
    ts = TimeSheet(branch=inputs.get('branch'), year=year, teams=teams)
    tsCollection.insert_one(ts.to_dict())


def insert_team(inputs, year, team: Team):
    # team_mem = TeamMember(name=inputs.get('name'), email=inputs.get('mail'), is_lead=False,
    #                       works=[], code=inputs.get('employee_id'),
    #                       position=inputs.get('position'), employment_status=True,
    #                       employee_category=inputs.get('employee_category')
    #                       )
    # team = Team(name=inputs.get('team'), members=[team_mem])
    query = {
        "branch": inputs.get('branch'),
        "year": year
    }
    tsCollection.update_one(
        filter=query, update={"$push": {"teams": team.to_dict()}}
    )


def insert_team_member(inputs, year, team_memeber: TeamMember):
    # team_mem = TeamMember(name=inputs.get('name'), email=inputs.get('mail'), is_lead=False,
    #                       works=[], code=inputs.get('employee_id'),
    #                       position=inputs.get('position'), employment_status=True,
    #                       employee_category=inputs.get('employee_category'))
    query = {
        "branch": inputs.get('branch'),
        "year": year
    }
    tsCollection.update_one(
        filter=query, update={"$push": {"teams.$[team].members": team_memeber.to_dict()}},
        array_filters=[
            {"team.name": inputs.get('team')}
        ]
    )


def data_to_excel(team: str, start_from: datetime, end_to: datetime):
    query = {
        'team': team,
        'date': {
            '$gte': start_from,
            '$lte': end_to
        }
    }
    result_set = unified_timesheet_view.find(query)
    result = []
    for rs in result_set:
        original_date = datetime.strptime(str(rs.get('date')), '%Y-%m-%d %H:%M:%S')
        data = {
            '_Date': str(datetime.strftime(original_date, '%d-%b-%Y')),
            'ID': rs.get('employee_id'),
            'Name': rs.get('name'),
            'Project/Tool': rs.get('tool'),
            'Task': rs.get('task'),
            'Ticket ID': rs.get('ticket_id'),
            'Hours Spent': rs.get('hours_spent'),
            'Comments': rs.get('comments')
        }
        result.append(data)
    return result


def get_current_week_works(inputs):
    current_date = datetime.now()
    start_of_week = current_date - timedelta(days=current_date.weekday())
    end_of_week = start_of_week + timedelta(days=4)
    query = {
        "branch": inputs.get('branch'),
        "year": str(current_date.year),
        "email": inputs.get('mail'),
        "date": {
            "$gte": start_of_week,
            "$lte": end_of_week
        }
    }
    result_set = unified_timesheet_view.find(query)
    week_report = []
    total_hours_in_week = 0
    for wk in result_set:
        report = WorkDayReport(work_id=wk.get("work_id"), date=str(datetime.date(wk.get("date"))),
                               tool=wk.get('tool'), task=wk.get('task'),
                               status=wk.get('status'),
                               comments=wk.get('comments'), hours_spent=wk.get('hours_spent'),
                               task_type=wk.get('task_type'),
                               ticket_system=wk.get('ticket_system'), ticket_id=wk.get('ticket_id'),
                               client=wk.get('client')
                               )
        total_hours_in_week = total_hours_in_week + int(report.hours_spent)
        week_report.append(report)
    total_month_hrs = get_current_and_previous_month(inputs)
    return {
        'total_hours': total_hours_in_week,
        'reports': week_report,
        'percentage': (total_hours_in_week / 40) * 100,
        'week': current_date.isocalendar()[1],
        'previous_month_hrs': total_month_hrs.get('previous_month'),
        'current_month_hrs': total_month_hrs.get('current_month')
    }


def get_report_by_custom_date(inputs, start_date: datetime, end_date: datetime):
    query = {
        "branch": inputs.get('branch'),
        # "year": str(current_date.year),
        "email": inputs.get('mail'),
        "date": {
            "$gte": start_date,
            "$lte": end_date
        }
    }
    result_set = unified_timesheet_view.find(query)
    week_report = []
    for wk in result_set:
        report = WorkDayReport(work_id=wk.get("work_id"), date=str(datetime.date(wk.get("date"))),
                               tool=wk.get('tool'), task=wk.get('task'),
                               status=wk.get('status'),
                               comments=wk.get('comments'), hours_spent=wk.get('hours_spent'),
                               task_type=wk.get('task_type'),
                               ticket_system=wk.get('ticket_system'), ticket_id=wk.get('ticket_id'),
                               client=wk.get('client')
                               )
        week_report.append(report)
    return week_report


def get_tools_or_projects(value: str):
    rs = projects_or_tools.find_one()
    return rs[value]


def get_current_and_previous_month(inputs):
    current_date = datetime.now()

    # Get the current month and year
    current_month = current_date.month
    current_year = current_date.year

    # Calculate the previous month
    previous_month = current_month - 1
    if previous_month == 0:
        previous_month = 12
        current_year -= 1

    query = {
        "branch": inputs.get('branch'),
        "email": inputs.get('mail')
    }
    result_set = unified_timesheet_view.find(query)
    previous = 0
    current = 0
    for rs in result_set:
        if datetime.date(rs.get('date')).month == previous_month:
            previous = previous + int(rs.get('hours_spent'))
        elif datetime.date(rs.get('date')).month == current_month:
            current = current + int(rs.get('hours_spent'))
    #     p_month_total_hrs = sum([int(rs.get('hours_spent')) for rs in previous
    #                          if datetime.date(rs.get('date')).month == previous_month])
    # c_month_total_hrs = sum([int(rs.get('hours_spent')) for rs in current
    #                          if datetime.date(rs.get('date')).month == current_month])
    return {
        'previous_month': previous,
        'current_month': current
    }
