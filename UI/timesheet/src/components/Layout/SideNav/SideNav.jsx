import { useState } from "react";
// import image from "../../../assets/images/Chevron_Left_Duo.png";
// import image1 from "../../../assets/images/Chevron_Right_Duo.png";
import { NavLink } from 'react-router-dom';
import { useMsal } from "@azure/msal-react";
import useAuth from "../../../hooks/useAuth";
import { setAuthToken, setUserInfo } from "../../../utils/storage";

const SideNav = ({onChange}) => {

  const { instance } = useMsal();
  const [{ data }, { setAuth }] = useAuth();
  const userLogout = () => {
    setAuth("");
    setAuthToken("");
    setUserInfo('');
    instance.logoutPopup({
      postLogoutRedirectUri: "/",
      // mainWindowRedirectUri: "/"
    });
  };

  return (
    <>
    <div className="sidenav">
      <div className="sidenav_content">
          <NavLink to="/home" className="link-tag" title="Home"><span className="icon icon-home"></span></NavLink>
          <span className="divider"></span>
          {/* <NavLink to="/timesheet" className="link-tag" title="Timesheet"><span className="icon icon-timesheet"></span></NavLink> */}
          {/* <span className="divider"></span> */}
          <NavLink to="/" className="link-tag" onClick={userLogout} title="Logout"><span className="icon icon-logout"></span></NavLink>
          {/* <span className="divider"></span>
          <NavLink to="/browse" className="link-tag" title="Browse"><span className="icon icon-mouse"></span></NavLink>
          <span className="divider"></span>
          <NavLink to="/folder" className="link-tag" title="Folder"><span className="icon icon-folder"></span></NavLink>
          <span className="divider"></span>
          <NavLink to="/users" className="link-tag" title="Users"><span className="icon icon-users"></span></NavLink> */}
      </div>
    </div>
    </>
  );
};

export default SideNav;
