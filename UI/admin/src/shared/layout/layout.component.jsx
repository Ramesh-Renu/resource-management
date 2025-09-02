import { Navigate, Outlet } from "react-router-dom";
import { Fragment, lazy, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  setAuthToken,
  setExpiresOn,
  getExpiresOn,
  getAuthType,
  setAuthType,
  setActiveWorkSpace,
  getAuthToken,
  setDeepLinkURL,
} from "utils/storage";
import useAuth from "hooks/useAuth";
import { useMsal } from "@azure/msal-react";
import { msalInstanceB2C, msalInstanceORG } from "authConfig";

// LAZY LOAD COMPONENT
const Header = lazy(() => import("./header/header.component"));
const Footer = lazy(() => import("./footer/footer.component"));
const SideMenu = lazy(() => import("./sidemenu/sidemenu.component"));

const Layout = () => {
  const [{ data }, { setAuth, getUserInfoData }] = useAuth();
  const { instance, accounts } = useMsal();
  const location = useLocation();

  const isAuthenticated = !!getAuthToken();
  const expiresOnTocken = localStorage.getItem("expiresOn");
  // console.log('Token:', expiresOnTocken); // Log the token to inspect its structure
  const expirationDate = expiresOnTocken
    ? new Date(expiresOnTocken * 1000)
    : null;
  useEffect(() => {
    if (
      data?.details?.workspaceDTO?.length === 0 ||
      data?.details?.workspaceDTO == undefined
    ) {
      getUserInfoData();
    }
  }, []);

  /** CLEARS TOKEN & LOGOUT USER */
  const userLogout = () => {
    setAuth("");
    setAuthToken("");
    setExpiresOn("");
    setActiveWorkSpace("");
    const activeInstance =
      getAuthType() == "B2C" ? msalInstanceB2C : msalInstanceORG;
    activeInstance.logoutPopup({
      postLogoutRedirectUri: "/",
    });
    setAuthType("");
  };

  useEffect(() => {
    if (expirationDate <= new Date() && isAuthenticated) {
      userLogout();
    } else if (!isAuthenticated) {
      setDeepLinkURL(location.pathname);
    }
  }, [isAuthenticated, instance, accounts, setAuth]);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Fragment>
      <div className="flex-col-1">
        <Header />
        <SideMenu /> {/* SIDE MENU */}
      </div>
      <div className="flex-col-2">
        <Outlet />
      </div>
      <Footer />
    </Fragment>
  );
};

export default Layout;
