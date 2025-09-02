import React, { Fragment } from "react";
import Notification from "./component/Notification";
// import { Col, Row } from "react-bootstrap";
import "../../styles/components/RightBar.scss";
import Calendar from "./component/Calendar";

const RightBar = () => {
  const date = new Date();
  return (
    <Fragment>
      <div className="right-bar">
        <Calendar date={date} />
        {/* <Notification /> */}
      </div>
    </Fragment>
  );
};

export default RightBar;
