import { useGlobalContext } from "store/context/GlobalProvider";
import { getIndividualGroupingAllData } from "services";

export const useTeamData = () => {
  const { teamCreateState, dispatch } = useGlobalContext();

  const getTeamDatas = async (params) => {
    const teamDatas = {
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
    };
    const data = await getIndividualGroupingAllData(teamDatas);
    dispatch({ type: "TEAM_CREATE_SUCCESS", payload: data });
  };

  const getToolBranchDatas = async (params) => {
    const toolBranchDatas = {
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
    };
    const data = await getIndividualGroupingAllData(toolBranchDatas);
    dispatch({ type: "BRANCH_CREATE_SUCCESS", payload: data, name: params.rootValue, year: params.yearValue});
  };

  return [teamCreateState, getTeamDatas, getToolBranchDatas];
};
