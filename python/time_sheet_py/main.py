import sys
from datetime import datetime
from dateutil import parser
import traceback
from io import BytesIO
from typing import List
import uuid
from deprecated import deprecated

import pandas as pd
from select import error

from Model.Any import TSModel
from Model.Work import Work
from openpyxl import load_workbook
from fastapi import FastAPI, UploadFile, Response, HTTPException
from fastapi.responses import JSONResponse
from flask import Flask

from Model.TimeSheet import TimeSheet as ts
from Model.Request import Root
from Model.UpdateRequest import Update
from Service.TSService import (
    build_model,
    save_in_db,
    query_builder,
    get_work_hrs,
    get_flatten_list,
    nan_to_number,
    nan_to_str,
    insert_and_update_by_color,
    remove_works_by_month,
    delete_by_key,
    get_all_products,
    remove_unsupported_date_formate
)
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import FileResponse
from Configuration.Configure import get_xl_file_path
from Configuration.LogConfig import get_default_log_setup
from EMT_Controller import EMTController
from RMT_Controller import RMTController

app = FastAPI()
app_flask = Flask(__name__)
app.include_router(EMTController.router, prefix="/emt")
app.include_router(RMTController.router, prefix="/rmt")
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["*"])
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
logger = get_default_log_setup('logs.log')
dict_of_months = {1: "JAN",
                  2: "FEB",
                  3: "MAR",
                  4: "APR",
                  5: "MAY",
                  6: "JUN",
                  7: "JUL",
                  8: "AUG",
                  9: "SEP",
                  10: "OCT",
                  11: "NOV",
                  12: "DEC"
                  }


async def custom_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content=exc.detail
    )


app.add_exception_handler(HTTPException, custom_exception_handler)


@app.post('/upload-file')
async def upload_file(file: UploadFile):
    excel_records: List[ts] = []
    try:
        logger.info('initiate for parsing')
        excel = pd.read_excel(file.file.read(), sheet_name='Daily_TaskSheet', parse_dates=['Date'])
        data = excel.to_dict(orient='records')
        logger.info('Parsing completed')
        try:
            branch = file.filename.split('_')[0]
            month = file.filename.split('_')[2]
            year = int(file.filename.split('_')[3].split('.')[0])
        except Exception as e:
            logger.error(f'Invalid file standards: {file.filename}')
            logger.error('cause: %s', traceback.format_exc())
            raise HTTPException(status_code=417,
                                detail={"message": 'Invalid file pattern',
                                        "valid_file_patterns":
                                            'Branch_Timesheet_Month_Year '
                                            '(or) Branch_TS_Month_Year',
                                        "month_format": "MMM",
                                        "year_format": "YYYY"
                                        })

        logger.info(f'initiate for deleting exist dataset for {month} month')

        try:
            remove_works_by_month(month, year)
        except Exception as e:
            logger.error('failed to remove data in db')
            logger.error('cause: %s', traceback.format_exc())
            raise HTTPException(status_code=500,
                                detail={
                                    "message": 'failed to remove existing data in database',
                                    "cause": str(e)
                                })

        logger.info(f'deletion of existing dataset for {month} month is completed')
        logger.info('starting to parse uploaded file')

        try:
            filtered_data = []
            for ts_obj in data:
                keys = []
                ts_obj.pop('S.No')
                for key in ts_obj:
                    if str(key).startswith('Unnamed'):
                        keys.append(key)
                for key in keys:
                    ts_obj.pop(key)
            for ts_obj in data:
                ts_obj['EmployeeId'] = nan_to_number(ts_obj['EmployeeId'])
                ts_obj['HoursSpent'] = nan_to_number(ts_obj['HoursSpent'])
                ts_obj['EmployeeMail'] = nan_to_str(ts_obj['EmployeeMail']).strip().lower()
                ts_obj['Tool/Project'] = nan_to_str(ts_obj['Tool/Project']).strip()
                ts_obj['TicketId'] = nan_to_str(ts_obj['TicketId'])
                ts_obj['Task'] = nan_to_str(ts_obj['Task']).strip()
                ts_obj['Comments'] = nan_to_str(ts_obj['Comments']).strip()
                ts_obj['work_id'] = str(uuid.uuid4())
                if ts_obj['EmployeeId'] != 0 and ts_obj['EmployeeMail'] != '' \
                        and ts_obj['Date'].__str__() != 'NaT' and ts_obj['Tool/Project'] != '':
                    ts_obj['Department'] = str(ts_obj['Department']).strip().upper()

                    # try:
                    #     date_string = datetime.fromisoformat(ts_obj['Date']).isoformat()
                    #     ts_obj['Date'] = date_string
                    # except ValueError as e:
                    #     print(f"Error: {e}")

                    if ts_obj not in filtered_data:
                        filtered_data.append(ts_obj)
        except Exception as e:
            logger.error('failed to fetch data in given file')
            logger.error('cause: %s', traceback.format_exc())
            raise HTTPException(status_code=500,
                                detail={
                                    "message": 'failed to fetch data in given file',
                                    "cause": str(e)
                                })

        logger.info('Finish parsing file')
        logger.info('starting to create model for parsed dataset')

        for dat_obj in filtered_data:
            try:
                build_model(dat_obj, excel_records, branch, str(year))
            except Exception as e:
                logger.error('failed to build model')
                logger.error('cause: %s', traceback.format_exc())
                raise HTTPException(status_code=500,
                                    detail={
                                        "message": 'failed to build model',
                                        "cause": sys.exc_info()
                                    })

        logger.info('complete creating model for parsed dataset')
        logger.info('saving in db...')

        for record in excel_records:
            try:
                save_in_db(record, branch, str(year))
            except Exception as e:
                logger.error("failed to save in database")
                print(traceback.format_exc())
                raise HTTPException(status_code=500,
                                    detail={"error": "failed to save in database",
                                            "cause": str(e)
                                            })
        logger.info('successfully... saved in db')
    except Exception as e:
        logger.error('cause: %s', traceback.format_exc())
        raise HTTPException(detail={
            "message": 'upload failed',
            "cause": e.__str__()
        }, status_code=404)
    return JSONResponse(status_code=200, content={
        "message": 'successfully uploaded',
    })


@deprecated(reason="This Endpoint deprecated is not used any more.")
@app.post('/file-upload')
async def file_upload(file: UploadFile):
    # try:
    #     insert_and_update_by_color(file)
    # except Exception as e:
    #     print(traceback.format_exc())
    #     return {"error": str(e)}
    return JSONResponse(status_code=418, content={
        "message": 'replace /file-upload by /upload-file',
    })


@app.post("/get-work-hours")
async def get_hours_spent_by_employee(name, request: Root):
    try:
        response = query_builder(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return response


@app.get("/download-file/{name}")
async def download_file(name):
    file_path = get_xl_file_path()
    year = datetime.now().year
    mon = dict_of_months[datetime.now().month]
    return FileResponse(path=file_path, filename=name + f"_TimeSheet_{mon}_{year}.xlsx")


@app.post('/get-work-hours-by-key')
async def get_hours_spent(request: Root):
    try:
        logger.info('Client Requested..')
        response = get_work_hrs(request)
        logger.info('Client Request Complete')
    except Exception as e:
        # Get the line number where the exception occurred
        _, _, tb = sys.exc_info()
        lineno = traceback.extract_tb(tb)[-1][1]

        # Build a clear error message
        error_message = f"Error on line {lineno}: {str(e)}"

        logger.error(f'Request failed due to: {error_message}')
        # logger.error('cause: %s', traceback.format_exc())
        return JSONResponse(status_code=500, content={
            "message": 'failed to fetch data for given input',
            "cause": error_message
        })
    return response


@app.post('/get-work-hours-by-all')
async def get_hours_by_all_products(requests: List[Root]):
    try:
        logger.info('Client Requested..')
        responses = []
        for request in requests:
            response = {'response': get_work_hrs(request), 'requested_key': request.requested_key}
            responses.append(response)
        logger.info('Client Request Complete')
    except Exception as e:
        logger.error(f'Request failed due to: {str(e)}')
        logger.error('cause: %s', traceback.format_exc())
        raise HTTPException(status_code=500, detail={
            "message": 'failed to fetch data for given input',
            "cause": str(e)
        })
    return responses


@app.get('/get-all-products')
async def get_products_list():
    try:
        logger.info('Client Requested..')
        responses = get_all_products()
        logger.info('Client Request Complete')
    except Exception as e:
        logger.error(f'Request failed due to: {str(e)}')
        logger.error('cause: %s', traceback.format_exc())
        return JSONResponse(status_code=500, content={
            "message": 'failed to fetch data for given input',
            "cause": str(e)
        })
    return responses


@app.get('/get-flatten-list')
async def get_all():
    try:
        response = get_flatten_list()
    except Exception as e:
        return e
    return response


@app.put('/update-file', status_code=202)
async def update_excel(file: UploadFile, response: Response):
    try:
        file_content = file.file.read()
        bytes_io = BytesIO(file_content)
        workbook = load_workbook(bytes_io)

        worksheet = workbook['Sheet1']
        target_color = 'FFFFFF00'
        header_row = [cell.value for cell in worksheet[1]]

        filtered_rows = []
        for row in worksheet.iter_rows():
            for cell in row:
                if cell.fill.start_color.rgb == target_color:
                    filtered_rows.append([cell.value for cell in row])
                    break

        filtered_dict_list = []
        if len(filtered_rows) == 0:
            response.status_code = 200
            return "no updates found.."
        for row in filtered_rows:
            row_dict = dict(zip(header_row, row))
            filtered_dict_list.append(row_dict)
        workbook.close()

        for ts_obj in filtered_dict_list:
            ts_obj['EmployeeId'] = nan_to_number(ts_obj['EmployeeId'])
            ts_obj['HoursSpent'] = nan_to_number(ts_obj['HoursSpent'])
            ts_obj['EmployeeMail'] = nan_to_str(ts_obj['EmployeeMail'])
            ts_obj['Tool/Project'] = nan_to_str(ts_obj['Tool/Project'])
            ts_obj['Task'] = nan_to_str(ts_obj['Task'])
            if ts_obj['EmployeeId'] != 0 and ts_obj['EmployeeMail'] != '' \
                    and ts_obj['Date'] != 'NaT' and ts_obj['Tool/Project'] != '':
                sts = bool(ts_obj.get('Department').lower == 'onboarding' or
                           ts_obj.get('Department').lower == 'support')
                work: Work = Work(date=ts_obj['Date'], task=ts_obj['Task'], tool=ts_obj['Tool/Project'],
                                  ticket_id=ts_obj['TicketId'], hours_spent=ts_obj['HoursSpent'],
                                  comments=ts_obj['Comments'],
                                  client='', task_type=('Tool' if sts else 'Project'),
                                  status='Completed', work_id=str(uuid.uuid4()),
                                  ticket_system=('Trello' if sts else '')
                                  )
                # update_data(work.to_dict(), ts_obj['EmployeeMail'], ts_obj['Department'])
    except Exception as e:
        response.status_code = 500
        print(traceback.format_exc())
        return {"error": str(e)}

    return JSONResponse(status_code=204, content="update successfully...")


@app.post('/get-duplicate-from-file')
async def get_same_data(file: UploadFile):
    try:
        excel = pd.read_excel(file.file.read(), parse_dates=['Date'])
        data = excel.to_dict(orient='records')
        final_collected_list_a = []
        final_collected_list_b = []
        dup = []
        for ts_obj in data:
            keys = []
            for k in ts_obj:
                if str(k).startswith('Unnamed'):
                    keys.append(k)
            for test in keys:
                ts_obj.pop(test)
        for ts_obj in data:
            ts_obj['EmployeeId'] = nan_to_number(ts_obj['EmployeeId'])
            ts_obj['HoursSpent'] = nan_to_number(ts_obj['HoursSpent'])
            ts_obj['EmployeeMail'] = nan_to_str(ts_obj['EmployeeMail']).lower().strip()
            ts_obj['Tool/Project'] = nan_to_str(ts_obj['Tool/Project']).strip()
            ts_obj['Comments'] = nan_to_str(ts_obj['Comments']).strip()
            ts_obj['TicketId'] = nan_to_str(ts_obj['TicketId']).strip()
            ts_obj['Task'] = nan_to_str(ts_obj['Task']).strip()
            ts_obj['S.No'] = nan_to_number(ts_obj['S.No'])
            if ts_obj['EmployeeId'] != 0 and ts_obj['EmployeeMail'] != '' \
                    and ts_obj['Date'].__str__() != 'NaT' and ts_obj['Tool/Project'] != '':
                ts_obj['Department'] = str(ts_obj['Department']).upper()
                final_collected_list_a.append(ts_obj)
                final_collected_list_b.append(ts_obj)
        for idx, a in enumerate(final_collected_list_a):
            count = 0
            for b in final_collected_list_b:
                if a['Date'] == b['Date'] and a['Task'] == b['Task'] and a['EmployeeMail'] == b['EmployeeMail'] \
                        and a['Tool/Project'] == b['Tool/Project']:
                    count = count + 1
            if count > 1:
                dup.append(a)
    except Exception as e:
        print(traceback.format_exc())
        return {"error": str(e)}
    return dup


@app.post('/delete-by-month')
async def remove_dataset_by_month(request: Update):
    try:
        remove_works_by_month(request.month, request.year)
    except Exception as e:
        return e
    return 'Success'


@app.post('/delete-by-key')
async def update_by_key(request: Update):
    if request.update_key is None or request.update_key == '':
        return JSONResponse(status_code=417, content="update_key field is required")
    else:
        return delete_by_key(request)


@app.post('/remove_mismatch')
async def remove_mismatched_datatype(request: TSModel):
    return remove_unsupported_date_formate(request)
