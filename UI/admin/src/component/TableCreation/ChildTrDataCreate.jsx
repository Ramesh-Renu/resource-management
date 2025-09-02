import React, { useState, useEffect, Fragment } from "react";
import IconsCheck from "./ui/IconsCheck/IconsCheck";
import appConstants from "../../core/constants";
import { motion, useIsPresent } from "framer-motion";
import MonthDataBind from "./MonthDataBind";
import useTeamMemberData from "../../hooks/useTeamMemberData";
import { useTeamData } from "../../hooks/useTeamData";
import { InnerChildDataCreate } from "./InnerChildDataCreate";

export default function ChildTrDataCreate({
  childData,
  parentClassName,
  childClassName,
  useIcon,
  currentBranch,
  parentRootName,
  setYear,
}) {
  let isPresent = useIsPresent();
  const [currentName, setCurrentName] = useState();
  const [childDataList, setChildDataList] = useState();
  const [showTeam, setShowTeam] = useState(false);
  const [checkTeamName, setCheckTeamName] = useState("");
  const [iconShow, setIconShow] = useState("");
  const showDataClassPlus = "show-data-plus";
  const collapseDataClassPluss = "collapse-data-plus";
  const collapseData = appConstants.ICON_TEMPLATE[useIcon][0];
  const showDataIcon = appConstants.ICON_TEMPLATE[useIcon][1];

  useEffect(() => {
    setChildDataList(
      parentRootName == "all_tool"
        ? childData?.toolClickBranch?.allBranch.filter(
            (tool) => tool.name == currentBranch
          )[0]?.datas
        : childData?.branchClickTeam?.datas
    );
    setCurrentName(currentBranch);
  });
  const [teamMemberDatas, getTeamMemberDatas] = useTeamMemberData();
  const [teamCreateState, getTeamDatas] = useTeamData();

  const childTeamNameClicked = (e) => {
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
    childDataList.forEach((team) => {
      if (team.root_value === teamName) {
        showData = showData ? !showTeam : true;
        let name = team.root_value ? team.root_value : " ";
        const teamParam = {
          grpKey: "member",
          teamRootValue: name,
          yearValue: setYear,
          branchRootValue: currentBranch,
        };
        const toolTeamParam = {
          rootValue: currentBranch,
          grpKey: "team",
          branchRootValue: teamName,
          yearValue: setYear,
        };
        switch (parentRootName) {
          case "all_team":
            if (
              showData &&
              !teamMemberDatas.allTeam.some((name) => name.team === teamName)
            ) {
              getTeamMemberDatas(teamParam);
            }
            break;
          case "all_tool":
            if (showData) {
              getTeamDatas(toolTeamParam);
            }
            break;
          default:
            return null;
        }
        setShowTeam(showData);
        setCheckTeamName(name);
        setIconShow(teamName);
      } else return;
    });
  };

  return (
    <Fragment>
      {childDataList?.length > 0 &&
        childDataList.map((data, a) => {
          const childMonth = data.months;
          let branchTeamName = data.root_value ? data.root_value : "";

          return (
            <Fragment key={a}>
              {!childData?.loading && (
                <motion.tr
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{ opacity: { duration: 2 } }}
                  style={{
                    position: isPresent ? "relative" : "absolute",
                    display: isPresent ? "table-row" : "flex",
                    alignItems: isPresent ? "" : "center",
                  }}
                  className={`${
                    iconShow === branchTeamName && showTeam
                      ? parentClassName + " " + showDataClassPlus
                      : parentClassName +
                        " " +
                        collapseDataClassPluss +
                        " w-full"
                  }`}
                  key={branchTeamName + a}
                  id={`${branchTeamName.replaceAll(" ", "-")}`}
                >
                  <td
                    role="button"
                    onKeyPress={childTeamNameClicked}
                    onClick={childTeamNameClicked}
                    aria-label={branchTeamName}
                    accesskeylabel={branchTeamName}
                    tabIndex={0}
                  >
                    <IconsCheck
                      onClick={() => childTeamNameClicked}
                      className={
                        iconShow === branchTeamName && showTeam
                          ? showDataIcon
                          : collapseData
                      }
                      ariaLabel={branchTeamName}
                    />
                    {branchTeamName}
                  </td>
                  <MonthDataBind
                    childMonth={childMonth}
                    branchTeamName={branchTeamName}
                  />
                </motion.tr>
              )}
              {childData?.loading && (
                <motion.tr
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{ opacity: { duration: 1.5 } }}
                  style={{
                    position: isPresent ? "relative" : "absolute",
                    display: isPresent ? "table-row" : "flex",
                    alignItems: isPresent ? " " : "center",
                  }}
                  className={
                    childData?.loading == "true"
                      ? "" + " w-full td-data-loading"
                      : "" + " w-full"
                  }
                  key={branchTeamName + "0" + a}
                >
                  <td colSpan={"12"}></td>
                </motion.tr>
              )}
              {checkTeamName === branchTeamName &&
                showTeam &&
                parentRootName == "all_tool" && (
                  <ChildDataCreate
                    childData={teamCreateState?.branchClickTeam.datas}
                    cname={branchTeamName}
                    currentName={currentName}
                    className={childClassName}
                    parentRootName={parentRootName}
                    iconShow={iconShow}
                    useIcon={useIcon}
                    setYear={setYear}
                  />
                )}
              {checkTeamName === branchTeamName &&
                showTeam &&
                parentRootName == "all_team" && (
                  <InnerChildDataCreate
                    innerchildData={teamMemberDatas.allTeam}
                    className={"InnerChildDataCreate"}
                    parentRootName={parentRootName}
                    iconShow={iconShow}
                    useIcon={useIcon}
                    currentTeamName={checkTeamName}
                    branchName={currentBranch}
                    toolName={currentName}
                    setYear={setYear}
                  />
                )}
            </Fragment>
          );
        })}
    </Fragment>
  );
}

export function ChildDataCreate({
  childData,
  className,
  parentRootName,
  useIcon,
  cname,
  currentName,
  setYear,
}) {
  const childDataList = childData;
  const collapseData = appConstants.ICON_TEMPLATE[useIcon][0];
  const showDataIcon = appConstants.ICON_TEMPLATE[useIcon][1];
  const [iconShow, setIconShow] = useState("");
  const [checkTeamName, setCheckTeamName] = useState("");
  const [showTeam, setShowTeam] = useState(false);
  let isPresent = useIsPresent();

  const [teamMemberDatas, getTeamMemberDatas] = useTeamMemberData();
  
  const rowNameClicked = (e) => {
    // if (parentRootName == "all_team") return;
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

    childDataList.forEach((team) => {
      if (team.root_value === teamName) {
        showData = showData ? !showTeam : true;
        let name = team.root_value ? team.root_value : " ";

        // const teamParam = {"grpKey":"member","teamRootValue":name};
        const toolTeamParam = {
          rootValue: currentName,
          grpKey: parentRootName == "all_tool" ? "member" : "tool",
          teamRootValue: name,
          branchRootValue: cname,
          yearValue: setYear,
        };

        switch (parentRootName) {
          case "all_team":
            getTeamMemberDatas(toolTeamParam);
            break;
          case "all_tool":
            getTeamMemberDatas(toolTeamParam);
            break;
          default:
            return null;
        }
        setShowTeam(showData);
        setCheckTeamName(name);
        setIconShow(teamName);
      } else return;
    });
  };
  return (
    <Fragment>
      {childDataList &&
        childDataList.map((child, c) => {
          let childMonth = child.months;
          let branchName = child.root_value ? child.root_value : "";
          let empName = child.empName ? child.empName : "";
          return (
            <Fragment key={c}>
              <motion.tr
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                }}
                transition={{ opacity: { duration: 1.5 } }}
                style={{
                  position: isPresent ? "relative" : "absolute",
                  display: isPresent ? "table-row" : "flex",
                  alignItems: isPresent ? " " : "center",
                }}
                className={
                  teamMemberDatas.loading == "true"
                    ? className + " w-full td-data-loading"
                    : className + " w-full"
                }
                id={`${branchName.replaceAll(" ", "-")}`}
                key={branchName + "0" + c}
              >
                <td
                  role="button"
                  onKeyPress={rowNameClicked}
                  onClick={rowNameClicked}
                  tabIndex={0}
                  aria-label={branchName}
                  accesskeylabel={branchName}
                >
                  {parentRootName == "all_tool" && (
                    <IconsCheck
                      onClick={() => rowNameClicked}
                      className={
                        iconShow === branchName && showTeam
                          ? showDataIcon
                          : collapseData
                      }
                      ariaLabel={branchName}
                    />
                  )}
                  {parentRootName == "all_tool" ? branchName : empName}
                </td>
                <MonthDataBind
                  childMonth={childMonth}
                  branchTeamName={branchName}
                />
              </motion.tr>
              {checkTeamName === branchName &&
                showTeam &&
                teamMemberDatas.allTeam &&
                !teamMemberDatas.loading && (
                  <InnerChildDataCreate
                    innerchildData={teamMemberDatas.allTeam}
                    className={"InnerChildDataCreate"}
                    parentRootName={parentRootName}
                    iconShow={iconShow}
                    useIcon={useIcon}
                    currentTeamName={checkTeamName}
                    branchName={cname}
                    toolName={currentName}
                    setYear={setYear}
                  />
                )}
            </Fragment>
          );
        })}
    </Fragment>
  );
}
