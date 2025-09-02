import { useGlobalContext } from "store/context/GlobalProvider";
import { getIndividualGroupingAllData } from "services";

const useToolList = () => {
  const { toolListState, dispatch } = useGlobalContext();

  const getToolList = async (paramValues) => {
    const toolListParam = {
      root_name: paramValues.rootName ? paramValues.rootName : "tool",
      root_value: paramValues.rootValue ? paramValues.rootValue : "",
      grp_key: paramValues.grpKey ? paramValues.grpKey : "tool",
      year: paramValues.yearValue,
      parent: {
        root_name: "member",
        root_value: paramValues.memberRootValue
          ? paramValues.memberRootValue
          : "",
        parent: {
          root_name: "team",
          root_value: paramValues.teamRootValue
            ? paramValues.teamRootValue
            : "",
          parent: {
            root_name: "branch",
            root_value: paramValues.branchRootValue
              ? paramValues.branchRootValue
              : "",
          },
        },
      },
    };
    const data = await getIndividualGroupingAllData(toolListParam);
    dispatch({ type: "TOOL_LIST_SUCCESS", payload: data});
  };
  return [toolListState, getToolList];
};

export default useToolList;
