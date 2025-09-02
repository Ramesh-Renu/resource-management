import Environment from "../environments/environment";

export default {
    showLog: (data) => {
      if (Environment.log) { // we change this to environment specific
        if (typeof (data) === 'string') {
          console.log(data);
        } else {
          console.log(...data);
        }
      }
    }
};