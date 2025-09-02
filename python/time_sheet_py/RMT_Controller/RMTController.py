import os
from datetime import datetime
from fastapi import APIRouter, HTTPException, Header, Depends, BackgroundTasks
from fastapi.responses import JSONResponse, FileResponse
from RMT_Service.RMTService import (
    excel_output_handler
)

router = APIRouter()


@router.get('/v1/download/excel-report')
def excel_generator(team: str, start_date: str, end_date: str, background_tasks: BackgroundTasks):
    response = excel_output_handler(team, start_date, end_date)
    if response.path is not None:
        # Add a background task to remove the file after the response is sent
        background_tasks.add_task(remove_temp_file, response.path)
    return response


async def remove_temp_file(temp_file_path: str):
    # Check if the file exists before removing it
    if os.path.exists(temp_file_path):
        os.remove(temp_file_path)
