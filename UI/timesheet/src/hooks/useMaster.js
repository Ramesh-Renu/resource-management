import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  toolsListAction, projectsListAction
} from "../store/actions/masterAction";

import { toolsSelector, projectsSelector } from "../store/selector/masterSelector";

/** TIMESHEET */
export const useTools = () => {

  const dispatch = useDispatch();
  const toolsList = useSelector(toolsSelector);
  const getToolsList = useCallback(
    (params) => dispatch(toolsListAction(params)), 
    [dispatch]
  );
  useEffect(()=>{
    dispatch(toolsListAction());
  },[])

  return [toolsList, getToolsList];
};

export const useProjects = () => {

  const dispatch = useDispatch();
  const projectsList = useSelector(projectsSelector);
  const getProjectsList = useCallback(
    (params) => dispatch(projectsListAction(params)), 
    [dispatch]
  );
  useEffect(()=>{
    dispatch(projectsListAction());
  },[])

  return [projectsList, getProjectsList];
};