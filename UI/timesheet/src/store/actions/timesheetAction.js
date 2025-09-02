import { createAsyncThunk } from "@reduxjs/toolkit";
import { getTaskList, saveTask, deleteTask, getTaskListByDate } from "../../services";

/** USED TO GET TASK LIST */
export const getTaskListAction = createAsyncThunk("getTaskList", async params => {
  const response = await getTaskList(params);
  return response.data;
});

/** USED TO SAVE WORK TASK */
export const saveTaskAction = createAsyncThunk("saveTask", async params => {
  const response = await saveTask(params);
  return response.data;
});

/** USED TO DELETE TASK */
export const deleteTaskAction = createAsyncThunk("deleteTask", async params => {
  const response = await deleteTask(params);
  return response.data;
});

/** USED TO GET TASK LIST BY DATE */
export const getTaskListByDateAction = createAsyncThunk("getTaskListByDate", async params => {
  const response = await getTaskListByDate(params);
  return response.data;
});