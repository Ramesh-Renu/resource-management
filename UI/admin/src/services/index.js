import api from "./api";
import loginApi from "./loginApi";
import { API } from "../constant/service";

/**
 *
 * @param {Record<string, any>} params
 * @returns {Promise<{
 *  data: {Record<string, any>}
 * }>}
 */
export const getLogin = (...props) => loginApi.POST(API.GET_LOGIN, ...props);
export const logout = (...props) => loginApi.POST(API.LOGOUT, ...props);
export const getUserInfo = (params) => loginApi.GET(API.GET_USER_INFO, params);
export const getUserDetailsById = (params) => loginApi.GET(API.GET_USER_DETAILS_BY_ID + '/' + params);
export const getPhotoSync = (params) => loginApi.PUT(API.GET_PHOTO_SYNC, params);

export const getGroupingAllData = (params) => api.POST(API.GET_GROUPING_ALL_DATA, params);
export const getIndividualGroupingAllData = (params) => api.POST(API.GET_INDIVIDUAL_GROUPING_ALL_DATA, params);

export const uploadMultipleAttachmentFile = (params) => api.FILEUPLOAD(API.UPLOAD_MULTIPLE_FILE, params);
export const downloadedAttachmentFile = (params) => api.FILEDOWNLOAD(API.DOWNLOADED_FILE + params.team+"&start_date="+params.start_date+"&end_date="+params.end_date, params);
