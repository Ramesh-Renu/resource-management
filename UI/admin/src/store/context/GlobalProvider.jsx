import React, { createContext, useContext, useReducer } from "react";

// Import reducers and initial states
import { authReducer, initialAuthState } from "../reducers/authReducer";
import { toastReducer, initialToastState } from "../reducers/toastReducer";
import { initialBranchState, branchReducer } from "../reducers/branchReducer";
import { initialBranchWiseTeamState, branchWiseTeamReducer } from "../reducers/branchWiseTeamReducer";
import { initialCombinedDataState, combinedDataReducer } from "../reducers/combinedDataReducer";
import { initialDownloadState, downloadExcelReducer } from "../reducers/downloadExcelReducer";
import { initialEmpHeadCountState, empHeadCountReducer } from "../reducers/empHeadCountReducer";
import { initialMemberTaskState, memberTaskReducer } from "../reducers/memberTaskReducer";
import { initialTeamCreateState, teamCreateReducer } from "../reducers/teamCreateReducer";
import { initialTeamMemberCreateState, teamMemberCreateReducer } from "../reducers/teamMemberCreateReducer";
import { initialToolListState, toolListReducer } from "../reducers/toolListReducer";
import { initialToolWiseState, toolWiseTeamReducer } from "../reducers/toolWiseTeamReducer";
import { initialUploadExcelState, uploadExcelReducer } from "../reducers/uploadExcelReducer";

// Create context
const GlobalContext = createContext();

// Combine reducers
const combineReducers = (reducers) => {
  return (state, action) => {
    return Object.keys(reducers).reduce((acc, key) => {
      acc[key] = reducers[key](state[key], action);
      return acc;
    }, {});
  };
};

// Root reducer with all slices
const rootReducer = combineReducers({
  authState: authReducer,
  toastState: toastReducer,
  branchesList: branchReducer,
  branchWiseTeamState: branchWiseTeamReducer,
  combinedDataState: combinedDataReducer,
  downloadExcelState: downloadExcelReducer,
  empHeadCountState: empHeadCountReducer,
  memberTaskState: memberTaskReducer,
  teamCreateState: teamCreateReducer,
  teamMemberCreateState: teamMemberCreateReducer,
  toolListState: toolListReducer,
  toolWiseTeamState: toolWiseTeamReducer,
  uploadExcelState: uploadExcelReducer,
});

// Initial state matching the reducers
const initialState = {
  authState: initialAuthState,
  toastState: initialToastState,
  branchesList: initialBranchState,
  branchWiseTeamState: initialBranchWiseTeamState,
  combinedDataState: initialCombinedDataState,
  downloadExcelState: initialDownloadState,
  empHeadCountState: initialEmpHeadCountState,
  memberTaskState: initialMemberTaskState,
  teamCreateState: initialTeamCreateState,
  teamMemberCreateState: initialTeamMemberCreateState,
  toolListState: initialToolListState,
  toolWiseTeamState: initialToolWiseState,
  uploadExcelState: initialUploadExcelState,
};

// Provider component
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(rootReducer, initialState);

  return (
    <GlobalContext.Provider value={{ ...state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};

// Hook to use context
export const useGlobalContext = () => useContext(GlobalContext);
