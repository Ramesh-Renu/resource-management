
export const initialDownloadState = {
  loading: false,
  error: null,
  dispMsg: true,
  setSuccessMsg: null,
  setErrorMsg: null,
};

export const downloadExcelReducer = (state = initialDownloadState, action) => {
  switch (action.type) {
    case "DOWNLOAD_EXCEL_PENDING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "DOWNLOAD_EXCEL_SUCCESS":
      return {
        ...state,
        loading: false,
        dispMsg: false,
        setSuccessMsg: action.payload.message,
        setErrorMsg: action.payload.cause,
        error: null,
      };

    case "DOWNLOAD_EXCEL_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload || "Failed to download Excel",
      };

    default:
      return state;
  }
};
