import api from "./api";
import { API } from "../core/service";
import timesheetAPI from "./timesheetAPI";

/**
 *
 * @param {Record<string, any>} params
 * @returns {Promise<{
 *  data: {Record<string, any>}
 * }>}
 */
export const getLogin = (...props) => api.POST(API.GET_LOGIN, ...props);
export const logout = (...props) => api.POST(API.LOGOUT, ...props);

/** USER PROFILE */
export const getUserInfo = (params) => api.GET(API.GET_USER_INFO, params);
export const getUserDetailsById = (params) => api.GET(API.GET_USER_DETAILS_BY_ID+'/'+params);

/** TIMESHEET */
export const getTaskList = (params) => timesheetAPI.GET(API.GET_TASK_LIST,params);
export const saveTask = (params) => timesheetAPI.POST(API.SAVE_TASK, params);
export const deleteTask = (params) => timesheetAPI.DELETE(API.DELETE_TASK,params);

/** MASTER */
export const toolsList = (params) => timesheetAPI.GET(API.TOOLS_LIST, params);
export const projectsList = (params) => timesheetAPI.GET(API.PROJECTS_LIST, params);
export const getTaskListByDate = (params) => timesheetAPI.GET(API.GET_REPORT_BY_DATE+'?'+params);