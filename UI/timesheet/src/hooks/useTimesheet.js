import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getTaskListAction,
  saveTaskAction,
  deleteTaskAction,
  getTaskListByDateAction
} from "../store/actions/timesheetAction";

import { timesheetSelector } from "../store/selector/timesheetSelector";
import useAuth from "../hooks/useAuth";

/** TIMESHEET */
export const useTimesheet = () => {

  const dispatch = useDispatch();
  const taskList = useSelector(timesheetSelector);
  const [{ data: auth }] = useAuth();

  /** TO GET ALL TASK LIST */
  const getTaskList = useCallback(
    (params) => dispatch(getTaskListAction(params)),
    [dispatch]
  );

  /** SAVE TASK */
  const saveTask = useCallback(
    (params) => dispatch(saveTaskAction(params)), [
    dispatch,
  ]);

  /** DELETE TASK */
  const deleteTask = useCallback(
    (params) => dispatch(deleteTaskAction(params)), 
    [dispatch]
  );

  /** GET TASK LIST BY DATE */
  const getTaskListByDate = useCallback(
    (params) => dispatch(getTaskListByDateAction(params)), 
    [dispatch]
  );

  // useEffect(()=>{
  //   dispatch(getTaskListAction((auth?.details?.emailId)?.toLowerCase()));
  // },[auth?.details?.emailId != ""])

  return [taskList, { getTaskList, saveTask, deleteTask, getTaskListByDate }];
};
