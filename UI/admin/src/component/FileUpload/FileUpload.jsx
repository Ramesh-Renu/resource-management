import React, { useState, useRef, useEffect } from "react";
import Select from "react-dropdown-select";
import appConstants from "../../core/constants";
import TimeSheetDownload from "./TimeSheetDownload";
import { useTeamData } from "../../hooks/useTeamData";
import AttachmentUpload from "shared/common/AttachmentUpload";
import { downloadedAttachmentFile } from "services";
import useToast from "hooks/useToast";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const { showToast } = useToast();
  // const uploadExcel = useSelector((state) => state.uploadExcel);
  const options = appConstants.BRANCH_NAME_LIST;
  const [teamCreateState, getTeamDatas, getToolBranchDatas] = useTeamData();
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [dateFrom, setDateFrom] = useState();
  const [dateTo, setDateTo] = useState();
  const [showError, setShowError] = useState({
    showError: false,
    errorMsg: "",
  });
  const [refreshDate, setRefreshDate] = useState(false);
  
  useEffect(() => {
    const teamParam = {
      grpKey: "team",
      branchRootValue: "India",
      yearValue: "2023",
    };
    getTeamDatas(teamParam);
  }, []);
  
  const teamSelected = (e) => {
    setSelectedTeam(e);
    setShowError(false);
  };
  const getFromDateRange = (e) => {
    setDateFrom(e);
    setShowError(false);
  };
  const getToDateRange = (e) => {
    setDateTo(e);
    setShowError(false);
  };
  const fetchDownloadAttachmentFile = async (paramData) => {
    try {
      const response = downloadedAttachmentFile(paramData);
      response.then((res) => {
        if (res?.status) {
          showToast({
            message: res.message,
            variant: "success",
          });
        }
      });
    } catch (error) {
      // Handle errors
      showToast({
        message: error,
        variant: "danger",
      });
    } finally {
    }
  };

  const downloadAttachment = () => {
      const data = {
        team: selectedTeam[0].root_value,
        start_date: dateFrom,
        end_date: dateTo,
      };
    fetchDownloadAttachmentFile(data);
  };

  return (
    <div className="fileUploadPage">
      <h1 className="fileUploadPage__heading">File Upload/Download Template</h1>
      <AttachmentUpload
        heading="Excel File Upload"
        moduleName={"confidential_attachment"}
        referenceId={null}
        headingSize={"l"} //s, m, l, xl
        isAccessDelete={true}
        isAccessUpload={true}
        fetchAttachmentFile={null}
        getAttachmentFile={null}
        cols={{ lg: 6, md: 12, xs: 12 }}
        displayFlex={"flex-row"}
      ></AttachmentUpload>

      <div className="row mt-5 ms-5">
        <div className="col-md-12 col-12 col-xl-6 col-lg-8">
          <h2 className="selectbranch text-center" style={{fontSize:"18px", margin: "0 0 20px 0"}}>Time Sheet download</h2>
          <div className="templateDownload">
            <div className="flex-row">
              <>
                <div className="flex-col">
                  <TimeSheetDownload
                    fromDate={getFromDateRange}
                    toDate={getToDateRange}
                    refreshDate={refreshDate}
                  />
                </div>
                <div className="flex-col">
                  {teamCreateState?.branchClickTeam?.datas && (
                    <Select
                      labelField="root_value"
                      valueField="root_value"
                      values={selectedTeam ? selectedTeam : []}
                      options={teamCreateState?.branchClickTeam?.datas}
                      onChange={teamSelected}
                      placeholder="Select/Type your Team"
                    />
                  )}
                </div>
              </>
              <button className="download-icon" onClick={downloadAttachment}>
                <span className="icon-download"></span>
              </button>
            </div>
            <p className="filetype-error">
              {showError.showError && showError.errorMsg}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
