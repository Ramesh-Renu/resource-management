import React, { Fragment } from "react";
import TimeTracker from "../../components/Shared/Widgets/TimeTracker";
import DailyProgress from "../../components/Shared/Widgets/DailyProgress";

const Timesheet = () => {
    return (
        <Fragment>
            {/* <TimeTracker /> */}
            <DailyProgress />
        </Fragment>
    )
}

export default Timesheet;