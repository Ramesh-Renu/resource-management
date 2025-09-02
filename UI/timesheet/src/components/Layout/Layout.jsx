import { Outlet } from 'react-router-dom';
import { Fragment, useEffect } from 'react';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import SideNav from './SideNav/SideNav';
import { Col, Row } from 'react-bootstrap';
import RightBar from "../../pages/RightBar/RightBar";

import { useMsal, useIsAuthenticated } from "@azure/msal-react";
import { loginRequest } from "../../authConfig";
import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { getAuthToken, setAuthToken, setUserInfo } from "../../utils/storage";

const Layout = ()=>{

  const { instance, accounts } = useMsal();
  const [{ data }, { setAuth, getUserInfo }] = useAuth();

  useEffect(() => {
    getUserInfo().then((res) => {      
      if(res){
        setUserInfo(res.payload);
      }
    });
  }, []);

  /** Redirect to login screen if authentication fails */
  const isAuthenticated = useIsAuthenticated();
  if (!isAuthenticated) {
    return <Navigate replace to="/" />;
  }

  /** Used to update local storage if cleared */
  if (isAuthenticated && (!getAuthToken() || data.accessToken)) {
    instance
      .acquireTokenSilent({ ...loginRequest, account: accounts[0] })
      .then((response) => {
        setAuth(response.accessToken);
        setAuthToken(response.accessToken);
      });
  }
    return (
      <Fragment>
        <div className="main-container m-0">
          <div className="p-0 left-layout">
              <Header />
              <div className="left-layout-container">
                <SideNav/>
                <div className="left-layout-container-outlet">
                  <Outlet />
                </div>
              </div>
          </div>
          {/* <div className="p-0 right-layout">
            <RightBar />
          </div> */}
        </div>
            
            
            {/* <Footer /> */}
      </Fragment>
    );
}

export default Layout;
