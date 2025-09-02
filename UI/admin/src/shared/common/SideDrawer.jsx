import React from "react";
import { Offcanvas } from "react-bootstrap";

const SideDrawer = ({ show, onHide, title, children, customWidth }) => {
  return (
    <Offcanvas
      show={show}
      // onHide={onHide}
      placement={"end"}
      className="offcanvas-below-navbar"
      style={{ width: customWidth || "28vw" }}
    >
      <Offcanvas.Header
        closeButton
        onClick={onHide}
        className="sidebarHeader d-flex align-items-center"
      >
        <h5 className="mt-3">{title}</h5>
      </Offcanvas.Header>
      <Offcanvas.Body>{children}</Offcanvas.Body>
    </Offcanvas>
  );
};

export default SideDrawer;
