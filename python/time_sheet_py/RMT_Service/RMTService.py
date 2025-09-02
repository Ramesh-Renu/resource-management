import os
from datetime import datetime
import json
import pandas as pd
from io import BytesIO
from tempfile import NamedTemporaryFile
from fastapi.responses import FileResponse, JSONResponse
from fastapi import HTTPException
from DB_Service.DataBaseUtils import data_to_excel

previous_exported_file_path = ''


def json_serializer(obj):
    if isinstance(obj, datetime):
        return obj.isoformat()
    raise TypeError("Type not serializable")


def excel_output_handler(team: str, start_from: str, end_to: str):
    start = datetime.strptime(start_from, '%Y-%m-%d')
    end = datetime.strptime(end_to, '%Y-%m-%d')
    op = data_to_excel(team, start, end)

    if not bool(op):
        raise HTTPException(status_code=404, detail=f'No data available for specified date range: {start_from} '
                                                    f'to {end_to}')
    op = json.dumps(op)

    df = pd.read_json(op, dtype={'Date': str})
    # df['Date'] = df['Date'].astype(str)
    excel_file = BytesIO()
    df.to_excel(excel_writer=excel_file, sheet_name='Task_Sheet', index=False)
    excel_file.seek(0)

    with NamedTemporaryFile(delete=False) as temp_file:
        temp_file.write(excel_file.getvalue())
        temp_file_path = temp_file.name

    response = FileResponse(path=temp_file_path, filename=f"{team}_TimeSheet.xlsx")
    return response
