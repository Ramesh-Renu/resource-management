import { useGlobalContext } from "store/context/GlobalProvider";
import { getIndividualGroupingAllData } from "services";

/**
 *
 * @returns {[{
 *  datas: [],
 *  loading: boolean,
 *  error: object,
 * }, {
 *  getMemberTaskDatas: () => void
 * }]}
 */
const useMemberTask = () => {
  const { memberTaskState, dispatch } = useGlobalContext();
  const getMemberTaskDatas = async (params) => {
    const getParam = {
      root_name: "tool",
      root_value: params.rootValue || "",
      grp_key: params.grpKey || "",
      year: params.yearValue,
      parent: {
        root_name: "member",
        root_value: params.memberRootValue || "",
        parent: {
          root_name: "team",
          root_value: params.teamRootValue || "",
          parent: {
            root_name: "branch",
            root_value: params.branchRootValue || "",
          },
        },
      },
    }
    const data = await getIndividualGroupingAllData(getParam);
    dispatch({ type: "MEMBER_TASK_SUCCESS", payload: data });
  };
  
  return [memberTaskState, getMemberTaskDatas];
};

export default useMemberTask;
