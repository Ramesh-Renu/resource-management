
export const initialUploadExcelState = {
  loading: false,
  error: null,
  dispMsg: true,
  setSuccessMsg: null,
  setErrorMsg: null,
};

export const uploadExcelReducer = (state = initialUploadExcelState, action) => {
  switch (action.type) {
    case "UPLOAD_EXCEL_PENDING":
      return {
        ...state,
        loading: true,
      };

    case "UPLOAD_EXCEL_SUCCESS":
      return {
        ...state,
        loading: false,
        dispMsg: false,
        setSuccessMsg: action.payload.message,
        setErrorMsg: action.payload.cause,
      };

    case "UPLOAD_EXCEL_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

