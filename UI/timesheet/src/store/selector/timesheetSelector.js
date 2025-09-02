import { createSelector } from "reselect";

/** ADD Tools */
export const timesheetSelector = createSelector(
    [
      state => state.timesheet.task.data,
      state => state.timesheet.task.weekData,
      state => state.timesheet.task.loading,
      state => state.timesheet.task.error,
      state => state.timesheet.task.message,
      state => state.timesheet.task.status,
      state => state.timesheet.task.addTask,
    ],
    (data, weekData, loading, error, message, status, addTask) => ({
      data,
      weekData,
      loading,
      error, 
      message,
      status, 
      addTask
    })
);
