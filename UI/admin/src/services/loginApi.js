import axios from "axios";
import Config from "../config";
import loggerService from "./logger.service";
import {
  issetAuthToken,
  getAuthToken,
  issetActiveWorkSpace,
  getActiveWorkSpace,
  issetAuthType,
  getAuthType,
} from "../utils/storage";

// Request methods
const GET = "GET";
const POST = "POST";
const PUT = "PUT";
const DELETE = "DELETE";

/**
 * Set headers & base url
 */
export function getHttpHeader() {
  // Set default headers
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    Timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };

  // if (issetAuthToken()) {
  //   headers['Authorization'] = `Bearer ${getAuthToken()}`;
  //   console.log(issetAuthToken(), getAuthToken())
  // }else{
  //   console.log(issetAuthToken(), getAuthToken())
  // }
  return headers;
}

export const axiosBase = axios.create({
  baseURL: Config.loginApiBaseUrl,
  headers: getHttpHeader(),
});

// Create an Axios request interceptor
axiosBase.interceptors.request.use(
  (config) => {
    // Get the user's authentication status (you can use a state management library like Redux or React Context)

    // Update the headers based on the user's authentication status
    if (issetAuthToken()) {
      config.headers["Authorization"] = `Bearer ${getAuthToken()}`;
    } else {
      // Remove the Authorization header if the user is not authenticated
      delete config.headers["Authorization"];
    }

    if (issetActiveWorkSpace()) {
      config.headers["WorkspaceId"] = `${getActiveWorkSpace()}`;
    } else {
      // Remove the Authorization header if the user is not authenticated
      delete config.headers["WorkspaceId"];
    }

    if (issetAuthType()) {
      config.headers["UserType"] = `${getAuthType()}`;
    } else {
      delete config.headers["UserType"];
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Http request
 */
export const request = async (
  method,
  path,
  httpParams,
  body,
  disableLoader = false,
  props
) => {
  // Console request time
  consoleRequestResponseTime("request", Config.loginApiBaseUrl + "" + path);
  // console.log('props',props);

  // Check method
  // eslint-disable-next-line default-case
  switch (method) {
    // Get
    case GET:
      return axiosBase
        .get(path, { params: httpParams })
        .then(function (response) {
          // handle success
          const processedData = processResponseData("success", path, response);
          return processedData;
        })
        .catch(function (error) {
          // handle error
          processResponseData("failure", path, error);
          throw error;
        })
        .finally(function () {});

    // Post
    case POST:
      return axiosBase
        .post(path, body, { params: httpParams })
        .then(function (response) {
          // handle success
          const processedData = processResponseData("success", path, response);
          return processedData;
        })
        .catch(function (error) {
          // handle error
          processResponseData("failure", path, error);
          throw error;
        })
        .finally(function () {});

    // Put
    case PUT:
      return axiosBase
        .put(path, body, { params: httpParams })
        .then(function (response) {
          // handle success
          const processedData = processResponseData("success", path, response);
          return processedData;
        })
        .catch(function (error) {
          // handle error
          processResponseData("failure", path, error);
          throw error;
        })
        .finally(function () {});
    // DELETE
    case DELETE:
      return axiosBase
        .delete(path, { data: body, params: httpParams })
        .then(function (response) {
          // handle success
          const processedData = processResponseData("success", path, response);
          return processedData;
        })
        .catch(function (error) {
          // handle error
          processResponseData("failure", path, error);
          throw error;
        })
        .finally(function () {});
  }
};

/**
 * Process the response data
 */
export const processResponseData = (type, path, data, failureMsg) => {
  // If success and data is object
  if (type === "success") {
    // data = convertNulltoEmpty(data);
    if (Config.trackHttpResponseInConsole) {
      loggerService.showLog("Response Success");
      loggerService.showLog(["Request Url", Config.loginApiBaseUrl + "" + path]);
      loggerService.showLog(["Body", data]);
    }
    return data;
  } else {
    if (Config.trackHttpResponseInConsole) {
      loggerService.showLog("Response Failure");
      loggerService.showLog(["Url", Config.loginApiBaseUrl + "" + path]);
      loggerService.showLog(["Body", data]);
    }

    /**
     * Show error msg if
     * 1. Message available in service
     * 2. Otherwise show custom error from each service request
     * 3. Otherwise, show default message 'Service Failure'
     */
    // Need to Confirm params
    console.log(failureMsg);
  }
};

/**
 * Convert json null to empty write console
 */
export const convertNulltoEmpty = (data) => {
  let stringifyData = JSON.stringify(data).replace(/null/i, '""');
  stringifyData = stringifyData.replace(/null/g, '""');
  const json = JSON.parse(stringifyData);
  return json;
};

/**
 * Request / Response Time Tracker
 */
const consoleRequestResponseTime = (type, url) => {
  if (Config.trackHttpTimeInConsole) {
    if (type === "request") {
      console.log("Request Url", url);
      console.log("Time Started", new Date());
    } else {
      console.log("Response Url", url);
      console.log("Time Ended", new Date());
    }
  }
};

/**
 * File upload handler
 */
export const doFileUpload = async (url, params) => {
  try {
    const formData = new FormData();
    if (params[0].body?.pageType === "comment") {
      // Append each file properly
      if (Array.isArray(params[0].files)) {
        params[0].files.forEach((file) => {
          formData.append("attachedFiles", file);
        });
      } else if (params[0].files instanceof File) {
        formData.append("attachedFiles", params[0].files);
      }
      formData.append("order_id", params[0].body?.order_id);
      formData.append("comment_id", params[0].body?.comment_id);
      formData.append("content", params[0].body?.content);
      formData.append("mentions", params[0].body?.mentions);
      const deletedAttachmentIds = params[0].body?.deleted_attachments.join(
        ","
      );

      formData.append("deleted_attachments", deletedAttachmentIds);
    } else {
      // Append each file properly
      if (Array.isArray(params[0].files)) {
        params[0].files.forEach((file) => {
          formData.append("files", file);
        });
      } else if (params[0].files instanceof File) {
        formData.append("files", params[0].files);
      }

      formData.append("module", `${params[0].body.module}`);
      formData.append("referenceId", `${params[0].body.referenceId}`);
    }
    const createXHR = () => new XMLHttpRequest();

    const response = await axios.post(url, formData, {
      baseURL: Config.plgBaseUrl,
      headers: {
        // Accept: "multipart/form-data",
        // "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${getAuthToken()}`,
      },
      httpAgent: createXHR,
    });

    const validResponse = response.data;
    const processedData = processResponseData("success", url, validResponse);
    return processedData;
  } catch (error) {
    console.error("Error during file upload:", error);
    throw error;
  }
};

/**
 * File Download
 */
export const doFileDownload = async (
  path,
  httpParams,
  body,
  disableLoader = false
) => {
  // Console request time
  consoleRequestResponseTime("request", Config.loginApiBaseUrl + "" + path);
  try {
    return axiosBase
      .get(path, {
        params: httpParams,
        responseType: "blob", // Ensure you get binary data
      })
      .then((res) => {
        if (res?.data) {
          const blob = new Blob([res.data]);
          const url = URL.createObjectURL(blob);

          const link = document.createElement("a");
          link.href = url;

          // Fallback for missing file name
          const fileName = body?.file_name || "downloaded_file";
          link.setAttribute("download", fileName);

          document.body.appendChild(link);
          link.click();

          // Clean up
          link.remove();
          URL.revokeObjectURL(url);
        }
      })
      .catch(function (error) {
        processResponseData("failure", path, error);
        throw error;
      });
  } catch (error) {
    console.error("Error during file download:", error);
    throw error;
  }
};

export default {
  GET: (path, ...props) => request(GET, path, ...props),
  POST: (path, ...props) => request(POST, path, props.params, ...props),
  PUT: (path, ...props) => request(PUT, path, props.params, ...props),
  DELETE: (path, ...props) => request(DELETE, path, props.params, ...props),
  FILEUPLOAD: (path, ...props) => doFileUpload(path, props),
  FILEDOWNLOAD: (path, ...props) =>
    doFileDownload(path, props.params, ...props),
};
