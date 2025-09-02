/**
 * Check storage exist or not
 */
export const issetLocalAuth = () => {
    return (localStorage.hasOwnProperty('userInfo') && localStorage.getItem('userInfo')!="undefined" && localStorage.getItem('userInfo')!=null)? true : false;
}

/**
 * Set data
 */
export const setUser  = async(data) =>{
    // Set storage
    localStorage.setItem('userInfo', JSON.stringify(data));
    return true;
}

/**
 * Get data
 */
export function getUser(key){
    if (issetLocalAuth) {
        const storageData = localStorage.getItem('userInfo');
        if (key === undefined) {
            return JSON.parse(storageData);
        } else {
            const sData = JSON.parse(storageData);
            return sData[key];
        }
    } else {
        console.log('Cannot get from storage: Local storage no set!');
        return '';
    }
}

/**
 * Add field to storage
 */
export function updateUser(key, value){
    if (issetLocalAuth) {
      const storageData = localStorage.getItem('userInfo');
      const sData = JSON.parse(storageData);
      sData[key] = value;

      // Set storage
      localStorage.setItem('userInfo', JSON.stringify(sData));
    } else {
      console.log('Cannot append to storage: Local storage no set!');
    }
}

/**
 * Flush the session after logout
 */
export const flushUserSession = async() => {
    localStorage.removeItem('userInfo');
    return false;
}