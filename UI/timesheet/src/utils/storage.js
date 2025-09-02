/** Check local auth exist */
export const issetAuthToken = async() => {
  return (sessionStorage.getItem('accessToken'))? true : false;
}

/** Set data */
export const setAuthToken  = async(data) =>{
  sessionStorage.setItem('accessToken', data);
  return true;
}

/** Get data */
export function getAuthToken(){
  if (issetAuthToken) {
      const storageData = sessionStorage.getItem('accessToken');
      return storageData;
  } else {
      console.log('Cannot get from storage: Session storage no set!');
      return '';
  }
}

/** Flush the session after logout */
export const flushAuthToken = async() => {
  sessionStorage.removeItem('accessToken');
  return false;
}


/** USER INFORMATION */

export const issetUserInfo = async() => {
  return (sessionStorage.getItem('userInfo')!="undefined" && sessionStorage.getItem('userInfo')!=null)? true : false;
}

/** Set User Data */
export const setUserInfo  = async(data) =>{
  sessionStorage.setItem('userInfo', JSON.stringify(data));
  return true;
}


/** Get data */
export function getUserInfo(){
  if (issetUserInfo) {
      const storageData = sessionStorage.getItem('userInfo');
      return JSON.parse(storageData);
  } else {
      console.log('Cannot get from storage: Session storage no set!');
      return '';
  }
}

/** Flush the session after logout */
export const flushUserInfo = async() => {
  sessionStorage.removeItem('userInfo');
  return false;
}