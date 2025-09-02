import React, { Fragment } from "react";
import TimeTracker from "../../components/Shared/Widgets/TimeTracker";
import CurrentTask from "../../components/Shared/Widgets/CurrentTask";
import WorkReport from "../../components/Shared/Widgets/WorkReport";
import LeaveDetails from "../../components/Shared/Widgets/LeaveDetails";
// import { getUser } from "../../core/storage.utils";
import TeamOverview from "../../components/Shared/Widgets/TeamOverview";
import EmployeeStatus from "../../components/Shared/Widgets/EmployeeStatus";
import InSufficientAttendance from "../../components/Shared/Widgets/InSufficientAttendance";
import Timesheet from "../Timesheet/Timesheet";

const Home = () => {
  return (
    <Fragment>
      <div className="home-container">
        <TimeTracker />
        <Timesheet />
        {
          // INDIVIDUAL & TEAM LEAD WIDGET BOARDS
          // (getUser('type')!=3) && <>
            // <CurrentTask />
          //   <div className="home-container-colWidget-12">
          //     <div className="home-container-colWidget-12-child-6">
          //       <WorkReport />
          //     </div>
          //     <div className="home-container-colWidget-12-child-6">
          //       <LeaveDetails />
          //     </div>
          //   </div>
          // </>
        }

        {
          // HUMAN RESOURCE WIDGETS
          // (getUser('type')==3) && <>
          //   <div className="home-container-colWidget-12">
          //     <div className="home-container-colWidget-12-child-4">
          //       {/* <WorkReport /> */}
          //       <TeamOverview />
          //     </div>
          //     <div className="home-container-colWidget-12-child-8">
          //       <WorkReport />
          //     </div>
          //   </div>

          //   <div className="home-container-colWidget-12">
          //     <div className="home-container-colWidget-12-child-6">
          //       <EmployeeStatus />
          //     </div>
          //     <div className="home-container-colWidget-12-child-6">
          //       <InSufficientAttendance />
          //     </div>
          //   </div>
          // </>
        }
        
      </div>      
    </Fragment>
  );
};

export default Home;
