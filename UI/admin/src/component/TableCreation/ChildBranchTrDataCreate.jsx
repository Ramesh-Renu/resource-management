import { Fragment, useEffect, useState } from "react";
import ChildTrDataCreate from "./ChildTrDataCreate";
import IconsCheck from "./ui/IconsCheck/IconsCheck";
import appConstants from "../../core/constants";
import { motion, useIsPresent } from "framer-motion";
import MonthDataBind from "./MonthDataBind";
import { useTeamData } from "../../hooks/useTeamData";

const ChildBranchTrDataCreate = ({
  data,
  useIcon,
  parentRootName,
  setYear,
}) => {
  const branches = data;
  let isPresent = useIsPresent();
  const [showTeam, setShowTeam] = useState(false);
  const [iconShow, setIconShow] = useState("");
  const [checkTeamName, setCheckTeamName] = useState("");
  const parentClassName = "branchTeamNameList";
  const childClassName = "TeamchildList";
  const [getTrDatas, setGetTrDatas] = useState([]);
  const collapseData = appConstants.ICON_TEMPLATE[useIcon][0];
  const showDataIcon = appConstants.ICON_TEMPLATE[useIcon][1];
  const [teamCreateState, getTeamDatas, getToolBranchDatas] = useTeamData();


  useEffect(() => {
    const teamParam = {
      grpKey: "team",
      branchRootValue: checkTeamName,
      yearValue: setYear,
    };
    const toolTeamParam = {
      rootValue: branches[0].root_value,
      grpKey: "branch",
      yearValue: setYear,
    };
    if (
      parentRootName == "all_team" &&
      teamCreateState?.branchClickTeam?.datas
    ) {
      getTeamDatas(teamParam);
    } else {
      getToolBranchDatas(toolTeamParam);
    }
  }, [setYear, parentRootName]);
  
  useEffect(() => {
    if (
      parentRootName == "all_team" &&
      teamCreateState?.branchClickTeam?.datas
    ) {
      setGetTrDatas(teamCreateState?.branchClickTeam?.datas);
    } else {
      setGetTrDatas(teamCreateState?.toolClickBranch?.datas);
    }
  }, [parentRootName, teamCreateState]);

  const branchNameClicked = (e) => {
    const text = Object.assign(
      {},
      ...Array.from(e.target.attributes, ({ name, value }) => ({
        [name]: value,
      }))
    );
    let teamName = e.target.ariaLabel || text.accesskeylabel;
    let showData = showTeam ? !showTeam : false;
    const nameCheck = checkTeamName;
    if (nameCheck === teamName) {
      showData = showData ? !showData : true;
      setShowTeam(showData);
      setIconShow(teamName);
    }
    const teamParam = {
      grpKey: "team",
      branchRootValue: teamName,
      yearValue: setYear,
    };
    const toolTeamParam = {
      rootValue: teamName,
      grpKey: "branch",
      yearValue: setYear,
    };
    switch (parentRootName) {
      case "all_team":
        if (
          teamCreateState?.branchClickTeam?.datas?.some(
            (value) => value.year === setYear
          )
        ) {
          setCheckTeamName(teamName);
          setShowTeam(!showTeam);
          return;
        }
        getTeamDatas(teamParam);
        break;
      case "all_tool":        
        if (
          teamCreateState?.toolClickBranch?.allBranch?.some(
            (value) => value.name === teamName
          )
        ) {
          setCheckTeamName(teamName);
          setShowTeam(!showTeam);
          return;
        }        
        getToolBranchDatas(toolTeamParam);
        
        break;
      default:
        return null;
    }
    branches.forEach((team) => {
      if (team.root_value === teamName) {
        showData = showData ? !showTeam : true;
        setCheckTeamName(team.root_value);
        setShowTeam(showData);
        setIconShow(teamName);
      } else {
        return;
      }
    });
  };

  return (
    <Fragment>
      {branches &&
        branches.map((child, b) => {
          let childMonth = child.months;
          let branchName = child.root_value;
          return (
            <Fragment key={b}>
              <motion.tr
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                }}
                transition={{ opacity: { duration: 1 } }}
                style={{
                  position: isPresent ? "relative" : "absolute",
                  display: isPresent ? "table-row" : "flex",
                  alignItems: isPresent ? "" : "center",
                }}
                className={"branchNameList" + " w-full"}
                id={`${branchName.replaceAll(" ", "-")}`}
                key={branchName}
              >
                <td
                  role="button"
                  onKeyPress={branchNameClicked}
                  onClick={branchNameClicked}
                  aria-label={branchName}
                  accesskeylabel={branchName}
                  tabIndex={0}
                >
                  <IconsCheck
                    onClick={() => branchNameClicked}
                    className={
                      iconShow === branchName && showTeam
                        ? showDataIcon
                        : collapseData
                    }
                    ariaLabel={branchName}
                  />
                  {branchName}
                </td>
                <MonthDataBind
                  childMonth={childMonth}
                  branchTeamName={branchName}
                />
              </motion.tr>

              {checkTeamName === branchName &&
                showTeam &&
                getTrDatas.length > 0 && (
                  <ChildTrDataCreate
                    childData={teamCreateState}
                    parentClassName={parentClassName}
                    childClassName={childClassName}
                    useIcon={useIcon}
                    currentBranch={checkTeamName}
                    parentRootName={parentRootName}
                    setYear={setYear}
                  />
                )}
            </Fragment>
          );
        })}
    </Fragment>
  );
};
export default ChildBranchTrDataCreate;
