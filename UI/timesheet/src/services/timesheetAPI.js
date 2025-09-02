import axios from "axios";
import Environment from "../environments/environment";
import loggerService from "./logger.service";
import { issetAuthToken, getAuthToken, issetUserInfo, getUserInfo } from '../utils/storage';

// Request methods
const GET = 'GET';
const POST = 'POST';
const PUT = 'PUT';
const DELETE = 'DELETE';

/**
* Set headers & base url
*/
export async function getHttpHeader(){
  // Set default headers
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  // if (issetAuthToken()) {
  //   headers['Authorization'] = `Bearer ${getAuthToken()}`;
  //   console.log(issetAuthToken(), getAuthToken())
  // }else{
  //   console.log(issetAuthToken(), getAuthToken())
  // }
  return headers;
}

export const axiosBase = axios.create({
  baseURL: Environment.timesheetApiBaseUrl,
  headers: await getHttpHeader()
});

// Create an Axios request interceptor
axiosBase.interceptors.request.use(
  (config) => {
    // Get the user's authentication status (you can use a state management library like Redux or React Context)

    // Update the headers based on the user's authentication status
    if (issetAuthToken()) {
      config.headers['Authorization'] = `Bearer ${getAuthToken()}`;
    } else {
      // Remove the Authorization header if the user is not authenticated
      delete config.headers['Authorization'];
    }

    if(issetUserInfo()){    
      const data = getUserInfo();
      if(data){
        const userParam = {
          branch: "India",
          team: "",
          employee_id: data.empCode,
          name: data.displayName,
          position: data.jobTitle,
          email: (data?.emailId).toLowerCase(),
          employee_category:"",
        }
        config.headers['user-info'] = btoa(JSON.stringify(userParam));
      }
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
export const request = async(method, path, httpParams, body, disableLoader = false) => {
  
  // Console request time
  consoleRequestResponseTime('request', Environment.apiBaseUrl+''+path);

  // Check method
  switch (method) {
    // Get
    case GET:
      return axiosBase.get(path, { params: httpParams })
      .then(function (response) {
        // handle success
        const processedData = processResponseData('success', path, response);
        return processedData;
      })
      .catch(function (error) {
        // handle error
        processResponseData('failure', path, error);
        throw error;
      })
      .finally(function () {});
    
    // Post
    case POST:
      return axiosBase.post(path, body, { params: httpParams })
      .then(function (response) {
        // handle success
        const processedData = processResponseData('success', path, response);
        return processedData;
      })
      .catch(function (error) {
        // handle error
        processResponseData('failure', path, error);
        throw error;
      })
      .finally(function () {});

    // Put
    case PUT:
      return axiosBase.put(path, body, { params: httpParams })
      .then(function (response) {
        // handle success
        const processedData = processResponseData('success', path, response);
        return processedData;
      })
      .catch(function (error) {
        // handle error
        processResponseData('failure', path, error);
        throw error;
      })
      .finally(function () {});

    // Put
    case DELETE:
      return axiosBase.delete(path, { data: body })
      .then(function (response) {
        // handle success
        const processedData = processResponseData('success', path, response);
        return processedData;
      })
      .catch(function (error) {
        // handle error
        processResponseData('failure', path, error);
        throw error;
      })
      .finally(function () {});
  }
}

/**
* Process the response data
*/
export const processResponseData = (type, path, data) => {
  // If success and data is object
  if (type === 'success') {
    // data = convertNulltoEmpty(data);
    if (Environment.trackHttpResponseInConsole) {
      loggerService.showLog('Response Success');
      loggerService.showLog(['Request Url', Environment.apiBaseUrl+''+path]);
      loggerService.showLog(['Body', data]);
    }
    return data;
  } else {
    if (Environment.trackHttpResponseInConsole) {
      loggerService.showLog('Response Failure');
      loggerService.showLog(['Url', Environment.apiBaseUrl+''+path]);
      loggerService.showLog(['Body', data]);
    }

    /**
     * Show error msg if
     * 1. Message available in service
     * 2. Otherwise show custom error from each service request
     * 3. Otherwise, show default message 'Service Failure'
     */
    // Need to Confirm params
  }
}

/**
* Convert json null to empty write console
*/
export const convertNulltoEmpty = (data) => {
  let stringifyData = JSON.stringify(data).replace(/null/i, '""');
  stringifyData = stringifyData.replace(/null/g, '""');
  const json = JSON.parse(stringifyData);
  return json;
}

/**
* Request / Response Time Tracker
*/
const consoleRequestResponseTime = (type, url) => {
  if (Environment.trackHttpTimeInConsole) {
    if (type === 'request') {
      console.log('Request Url', url);
      console.log('Time Started', new Date());
    } else {
      console.log('Response Url', url);
      console.log('Time Ended', new Date());
    }
  }
}


export default {
  GET: (path, ...props) => request(GET, path, ...props),
  POST: (path, ...props) => request(POST, path, props.params, ...props),
  PUT: (path, ...props) => request(PUT, path, props.params, ...props),
  DELETE: (path, ...props) => request(DELETE, path, props.params, ...props),
};
