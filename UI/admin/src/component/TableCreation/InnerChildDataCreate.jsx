import React, { useState, Fragment, useEffect } from "react";
import { motion, useIsPresent } from "framer-motion";
import MonthDataBind from "./MonthDataBind";
import useMemberTask from "../../hooks/useMemberTask";
import appConstants from "../../core/constants";

export function InnerChildDataCreate({
  innerchildData,
  className,
  currentTeamName,
  branchName,
  toolName,
  parentRootName,
  setYear,
}) {
  const [childDataList, setChildDataList] = useState([]);
  let isPresent = useIsPresent();
  const [showTeam, setShowTeam] = useState(false);
  const [checkTeamName, setCheckTeamName] = useState("");
  const [memberTaskDatas, getMemberTaskDatas] = useMemberTask();
  const monthWise = appConstants.MONTHS_TEMPLATE;
  const monthName = monthWise.map((m) => m.name);
  const [taskMonth, setTaskMonth] = useState("");
  useEffect(() => {
    setChildDataList(
      innerchildData.filter((name) => name.team == currentTeamName)[0]?.members
    );
  }, [innerchildData]);

  const d = new Date();
  const setMonth = d.getMonth() - 1;
  let name = monthName[setMonth == -1 ? "11" : setMonth];

  useEffect(() => {
    setTaskMonth(name);
  }, []);

  const rowSubNameClicked = (e) => {
    // Prevent clicking inside popup from re-triggering this
    if (e.target.closest("#cell-popup")) return;
    const popup = document.getElementById("cell-popup");
    if (popup) {
      console.log("popup", popup.getBoundingClientRect());
    }

    const text = Object.assign(
      {},
      ...Array.from(e.target.attributes, ({ name, value }) => ({
        [name]: value,
      }))
    );

    let empName = e.target.ariaSelected || text.ariaselected;
    let showData = showTeam ? !showTeam : false;
    const nameCheck = checkTeamName;

    if (nameCheck === empName) {
      showData = !showData;
      setShowTeam(showData);
    }

    childDataList.forEach((team) => {
      if (team.root_value === empName) {
        showData = showData ? !showTeam : true;
        let name = team.root_value ? team.root_value : " ";
        const toolTeamParam = {
          rootValue: parentRootName == "all_tool" ? toolName : "",
          grpKey: parentRootName == "all_tool" ? "task" : "tool",
          yearValue: setYear,
          memberRootValue: name,
          teamRootValue: currentTeamName,
          branchRootValue: branchName,
        };
        switch (parentRootName) {
          case "all_team":
          case "all_tool":
            getMemberTaskDatas(toolTeamParam);
            break;
          default:
            return null;
        }
        setShowTeam(showData);
        setCheckTeamName(name);
      }
    });
  };

  return (
    <Fragment>
      {childDataList &&
        childDataList.map((child, k) => {
          let childMonth = child.months;
          let branchName = child.root_value ? child.root_value : " ";
          let empName = child.empName ? child.empName : " ";
          const monthClicked = (e) => {
            e.stopPropagation();
            let text = Object.assign(
              {},
              ...Array.from(e.target.attributes, ({ name, value }) => ({
                [name]: value,
              }))
            );
            setTaskMonth(e.target.title);
          };
          return (
            <Fragment key={k + 1}>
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
                className={className + " w-full"}
                id={`${branchName.replaceAll(" ", "-")}`}
                key={branchName + "0" + k}
              >
                <td
                  role="button"
                  tabIndex={0}
                  aria-label={branchName}
                  aria-selected={
                    parentRootName == "all_tool" ? child.root_value : branchName
                  }
                  ariaselected={
                    parentRootName == "all_tool" ? child.root_value : branchName
                  }
                  onKeyPress={rowSubNameClicked}
                  onClick={rowSubNameClicked}
                >
                  {empName}

                  {checkTeamName == branchName &&
                    showTeam &&
                    memberTaskDatas.datas && (
                      <div className="task-popup" id="cell-popup">
                        {!memberTaskDatas.loading && (
                          <>
                            <span
                              className="icon-close"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowTeam(false);
                              }}
                            ></span>
                            <div className="task-month-btn">
                              {monthName.map((mname, i) => {
                                return (
                                  <Fragment key={i + "btn"}>
                                    <button
                                      onClick={monthClicked}
                                      title={mname}
                                      className={
                                        taskMonth == mname
                                          ? "mbtn active"
                                          : "mbtn"
                                      }
                                    >
                                      {mname}
                                    </button>
                                  </Fragment>
                                );
                              })}
                            </div>
                            <TaskListCreate
                              taskMonth={taskMonth}
                              memberTaskDatas={memberTaskDatas.datas}
                              parentRootName={parentRootName}
                            />
                          </>
                        )}
                        {memberTaskDatas.loading && (
                          <div className="loading-card">
                            <div className="loading-card-skeleton"></div>
                          </div>
                        )}
                      </div>
                    )}
                </td>
                <MonthDataBind
                  childMonth={childMonth}
                  branchTeamName={branchName}
                  title={
                    branchName == checkTeamName && showTeam === true
                      ? taskMonth
                      : ""
                  }
                />
              </motion.tr>
            </Fragment>
          );
        })}
    </Fragment>
  );
}

export function TaskListCreate({ taskMonth, memberTaskDatas, parentRootName }) {
  const monthName = memberTaskDatas.map((m) => m.month);
  return (
    <Fragment>
      {monthName.includes(taskMonth) && (
        <ol
          className={`task-list ${
            parentRootName === "all_team" ? "order-list" : "unorder-list"
          }`}
        >
          {memberTaskDatas.map((tas, i) => {
            if (tas.month === taskMonth) {
              return (
                <li className="task-des" key={"li3" + i}>
                  {tas.root_value}
                </li>
              );
            } else return;
          })}
        </ol>
      )}
      {!monthName.includes(taskMonth) && (
        <div className="task-list">
          <p className="task-des">No Data Found for this Month...</p>
        </div>
      )}
    </Fragment>
  );
}
