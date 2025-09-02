import React, { useState, useEffect, lazy, Fragment, useRef } from "react";
import { Col, Row, Card } from "react-bootstrap";
import { ChartColorPalette } from "../../core/constants";
import useToolList from "../../hooks/useToolList";
import useBranches from "../../hooks/useBranches";
import useToolWiseTeam from "../../hooks/useToolWiseTeam";
import useBranchWiseTeam from "../../hooks/useBranchWiseTeam";
import YearSelection from "../YearSelection";
import { useGlobalContext } from "store/context/GlobalProvider";
import { getIndividualGroupingAllData } from "services";
import useToast from "hooks/useToast";

const ChartCreate = lazy(() => import("./ChartCreate"));
const TeamChart = lazy(() => import("./TeamChart"));
const BranchChart = lazy(() => import("./BranchChart"));
const CardInformation = lazy(() => import("../../shared/card/card.component"));

const Dashboard = () => {
  const { empHeadCountState, combinedDataState, dispatch } = useGlobalContext();
  const { showToast } = useToast();
  const [btnActive, setBtnActive] = useState("team");
  const [toolList, getToolList] = useToolList();
  const [branchesList, getBranchesData] = useBranches();
  const [yearUpdate, setYearUpdate] = useState();
  const [toolandTeam, getToolandTeam] = useToolWiseTeam();
  const [branchandTeam] = useBranchWiseTeam();
  const chartColor = ChartColorPalette;
  const ticketFetchedRef = useRef(false);

  useEffect(() => {
    setBtnActive("team");
    showTeamData();
    dispatch({ type: "BRANCH_CREATE_SUCCESS", payload: [] });
  }, []);

  const showTeamData = () => {
    setBtnActive("team");
  };
  const showProductData = () => {
    setBtnActive("tool");
  };
  const setGettingYear = (e) => {
    setYearUpdate(e);
  };

  const fetchToolTimeCountData = async (param) => {
    if (combinedDataState.loading) return; // Prevent multiple calls
    try {
      const response = getIndividualGroupingAllData(param);
      response.then((res) => {
        if (res?.status) {
          dispatch({ type: "COMBINED_DATA_FULFILLED", payload: res.data });
        }
      });
    } catch (error) {
      // Handle errors
      showToast({
        message: error,
        variant: "danger",
      });
    }
  };
  const empHeadCountData = async (param) => {
    if (empHeadCountState.loading) return; // Prevent multiple calls
    try {
      ticketFetchedRef.current = true;
      const response = getIndividualGroupingAllData(param);
      response.then((res) => {
        if (res?.status) {
          dispatch({ type: "EMP_HEAD_COUNT_SUCCESS", payload: res.data });
        }
      });
    } catch (error) {
      // Handle errors
      showToast({
        message: error,
        variant: "danger",
      });
    }
  };

  useEffect(() => {
    if (yearUpdate != undefined) {
      fetchToolTimeCountData({
        root_name: "tool",
        root_value: "",
        grp_key: "",
        year: yearUpdate[0]?.name,
        parent: {
          root_name: "member",
          root_value: "",
          parent: {
            root_name: "team",
            root_value: "",
            parent: {
              root_name: "branch",
              root_value: "",
            },
          },
        },
      });
      empHeadCountData({
        root_name: "tool",
        root_value: "",
        grp_key: "member",
        year: yearUpdate[0]?.name,
        parent: {
          root_name: "member",
          root_value: "",
          parent: {
            root_name: "team",
            root_value: "",
            parent: {
              root_name: "branch",
              root_value: "",
            },
          },
        },
      });
      getToolList({ rootName: "tool", yearValue: yearUpdate[0]?.name });
      getBranchesData({ grpKey: "branch", yearValue: yearUpdate[0]?.name });
    }
  }, [yearUpdate]);

  return (
    <div className="dashboardPage">
      <Row className="dashboardPage-body">
        <YearSelection
          title={"Dashborad | Data Graph  "}
          getSelectedYear={setGettingYear}
        />
        {(combinedDataState?.datas !== null &&
          combinedDataState?.datas[0]?.months?.length > 0 &&
          yearUpdate != undefined && (
            <Col className="dashboardPage-body-col">
              <CardInformation
                getHeadCount={empHeadCountState?.headCount}
                getTotalHours={combinedDataState?.totalHours}
                getToolList={toolList.toolCount}
              />
              <Row>
                <Col xl="7" xs="12">
                  <Card>
                    <Card.Header>
                      <h5>Total Euroland</h5>
                    </Card.Header>
                    <Card.Body>
                      {(combinedDataState?.datas[0]?.months?.length > 0 &&
                        combinedDataState?.datas[0]?.months && (
                          <ChartCreate
                            chartTYpe={"bar"}
                            xaxisData={combinedDataState?.datas[0].months}
                            xaxisTitleColor={chartColor.palette2.color3}
                            yaxisTitleColor={chartColor.palette2.color3}
                            themeColor={chartColor.palette2.color3}
                          />
                        )) || (
                        <p className="chart-value-not-found">
                          {"No data found for this Year of " + yearUpdate}
                        </p>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
                <Col xl="5" xs="12">
                  <Card>
                    <Card.Body>
                      {(toolList?.datas?.length > 0 && (
                        <ChartCreate
                          chartTYpe={"area"}
                          xaxisData={toolList.datas}
                          xaxisTitleColor={chartColor.palette10.color2}
                          yaxisTitleColor={chartColor.palette10.color2}
                          themeColor={chartColor.palette10.color2}
                        />
                      )) || (
                        <p className="chart-value-not-found">
                          {"No data found for this Year of " + yearUpdate}
                        </p>
                      )}
                    </Card.Body>
                    <Card.Footer className="chart-footer">
                      <h6 className="text-muted m-b-30 m-t-15">
                        Actual Hours and Estimated Hours
                      </h6>
                      <Row>
                        <Col xs="6" className="b-r-default">
                          <h6 className="text-muted m-b-10">Actual Hours</h6>
                          <h4 className="m-b-0 f-w-600 ">
                            {toolList?.datas?.length > 0 ? "211" : "0"}
                          </h4>
                        </Col>
                        <Col xs="6">
                          <h6 className="text-muted m-b-10">Estimated Hours</h6>
                          <h4 className="m-b-0 f-w-600 ">
                            {toolList?.datas?.length > 0 ? "152" : "0"}
                          </h4>
                        </Col>
                      </Row>
                    </Card.Footer>
                  </Card>
                </Col>
              </Row>
              <Row>
                <div className="pieDonutChart-box col-12">
                  <div className="card">
                    <div className="select-option">
                      <button
                        className={
                          btnActive == "team"
                            ? "showTeamData active"
                            : "showTeamData"
                        }
                        onClick={showTeamData}
                      >
                        Team List
                      </button>
                      <button
                        className={
                          btnActive == "tool"
                            ? "showTeamData active"
                            : "showTeamData"
                        }
                        onClick={showProductData}
                      >
                        Product List
                      </button>
                    </div>
                    {btnActive === "team" &&
                      branchandTeam?.branchWiseTeamDatas &&
                      branchesList && (
                        <Row className="chart-row">
                          <BranchChart
                            showData={branchesList.datas}
                            name={
                              btnActive == "team" ? "All Branch" : "All Product"
                            }
                            grpKey={btnActive}
                          />
                          <TeamChart
                            showData={branchandTeam?.branchWiseTeamDatas}
                            grpKey={btnActive}
                          />
                        </Row>
                      )}
                    {btnActive === "tool" && toolList && toolandTeam && (
                      <Row className="chart-row">
                        <BranchChart
                          showData={toolList.datas}
                          name={
                            btnActive == "team" ? "All Branch" : "All Product"
                          }
                          grpKey={btnActive}
                        />
                        <TeamChart
                          showData={toolandTeam?.toolWiseTeamDatas}
                          grpKey={btnActive}
                        />
                      </Row>
                    )}
                  </div>
                </div>
              </Row>
            </Col>
          )) ||
          (combinedDataState?.datas !== null &&
            combinedDataState?.datas[0]?.months?.length == 0 &&
            yearUpdate != undefined && (
              <p className="chart-value-not-found">
                {"No Data found for this Year of " + yearUpdate[0]?.name}
              </p>
            ))}
        {combinedDataState?.loading && (
          <div className="loading-card">
            <div className="loading-card-skeleton"></div>
          </div>
        )}
      </Row>
    </div>
  );
};

export default Dashboard;
