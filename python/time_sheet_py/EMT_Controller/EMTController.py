import json
from base64 import b64decode

from fastapi import APIRouter, HTTPException, Header, Depends
from fastapi.responses import JSONResponse
from urllib.parse import quote
from datetime import datetime
from EMT_Model.InsertionRequest import InsertionRequest
from EMT_Model.DeletionRequest import DeletionRequest
from DB_Service.DataBaseUtils import (
    get_all_tools,
    get_current_week_works,
    get_report_by_custom_date,
    get_tools_or_projects
)
from EMT_Service.EmployeeService import (
    get_employee_work_hours_by_emp_id,
    insert_record,
    delete_record,
    adding_fields_db
)
from Security_Service.SecurityService import decrypt_headers

router = APIRouter()


# def validate_headers(team: str = Header(...), branch: str = Header(...), employee_id: str = Header(...),
#                      email: str = Header(...), name: str = Header(...), position: str = Header(...),
#                      employee_category: str = Header(...)):
#     if not team or not branch or not id:
#         raise HTTPException(status_code=400, detail="Missing required headers")
#     return {
#         "team": team,
#         "branch": branch,
#         "employee_id": employee_id,
#         "email": email,
#         "name": name,
#         "position": position,
#         "employee_category": employee_category
#     }

def validate_headers(user_info: str = Header(...)):
    try:
        # decrypt = decrypt_headers(details)
        # data = json.loads(decrypt)
        data = json.loads(b64decode(user_info))
    except Exception:
        raise HTTPException(status_code=400, detail='invalid request')
    return {
        "team": data.get('team'),
        "branch": data.get('branch'),
        "employee_id": data.get('employee_id'),
        "mail": data.get('email'),
        "name": data.get('name'),
        "position": data.get('position'),
        "employee_category": data.get('employee_category')
    }


@router.get('/v1/tools')
async def get_tools():
    return get_all_tools()


@router.get('/v1/working_hours')
async def get_employee_work_hours(headers=Depends(validate_headers)):
    try:
        response = get_employee_work_hours_by_emp_id(headers.get('mail'))
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post('/v1/save')
async def insert_work_day_record(request: InsertionRequest, headers=Depends(validate_headers)):
    try:
        return insert_record(request, headers)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete('/v1/delete')
async def delete_work_day_record(request: DeletionRequest, headers=Depends(validate_headers)):
    try:
        return delete_record(request, headers)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get('/v1/data_correction')
async def data_correction(file_path):
    adding_fields_db(file_path)


@router.get('/v1')
async def get_weekly_report(headers=Depends(validate_headers)):
    return get_current_week_works(headers)


@router.get('/v1/report')
async def get_report_by_date(from_date, to_date, headers=Depends(validate_headers)):
    date_from = datetime.strptime(from_date, '%Y-%m-%d')
    date_to = datetime.strptime(to_date, '%Y-%m-%d')
    return get_report_by_custom_date(headers, date_from, date_to)


@router.get('/v1/get/{task_type}')
async def get_tools_or_project(task_type: str):
    return get_tools_or_projects(task_type)
