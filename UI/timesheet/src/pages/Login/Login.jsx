import React, { useState, useEffect } from "react";
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal, useIsAuthenticated } from '@azure/msal-react';
import { loginRequest } from "../../authConfig";
import { Navigate } from "react-router-dom";
import { showToast } from "../../store/slice/toast";
import { useDispatch } from 'react-redux';
import useAuth from "../../hooks/useAuth";
import {setAuthToken, getAuthToken, setUserInfo, issetUserInfo} from '../../utils/storage';
import loginBanner from '../../assets/images/login-banner.svg';

export default function Login() {
  
  const { instance, inProgress, accounts } = useMsal();
  const [{ data }, {setAuth, getUserInfo}] = useAuth();

  /** AD Login Redirection */
  const handleLogin = (loginType) => {
    if (loginType === "popup") {
        instance.loginPopup(loginRequest).catch(e => {
          console.log(e);
        });
    } else if (loginType === "redirect") {
        instance.loginRedirect(loginRequest).catch(e => {
          console.log(e);
        });
    }
  }

  /** Used to get - Access Token using account scope */
  const dispatch = useDispatch();
  const isAuthenticated = useIsAuthenticated();
  if (isAuthenticated) {
    instance.acquireTokenSilent({...loginRequest, account: accounts[0] }).then((response) => {
      const authToken = getAuthToken();
      if(!authToken){
        dispatch(showToast({title:'Welcome !', message:'You have successfully logged in to your account', variant: 'success'}));      
      }
      setAuth(response.accessToken)
      setAuthToken(response.accessToken);
      if(!issetUserInfo){
        getUserInfo().then((res) => {      
          if(res){
            setUserInfo(res.payload);
          }
        });
      }
      // getUserInfo();
    })
    return <Navigate replace={true} to="/home" />;
  }

  return (
    <>
      <div className="login-page">
        <div className="login-form">
          <div className="login-form-banner">
            <img src={loginBanner} alt="Login" />
          </div>
          <div className="login-form-container">
            <p className="login-form-container-title">Welcome!</p>
            <AuthenticatedTemplate>
              <button className="login-form-container-button">
                <span>Loading...</span>
              </button>
            </AuthenticatedTemplate>
            <UnauthenticatedTemplate>
              {/* LOGIN BUTTON */}
              <button className="login-form-container-button" onClick={() => handleLogin("redirect")} disabled={(inProgress === "login") && true}>
                {
                  (inProgress === "login") ? ( <span>Logging in progress....</span> ) : (<span>Login with Euroland ID</span>)
                }
              </button>
              {/* FORGOT PASSWORD */}
              <a href="https://acc.euroland.com/">Forgot Password?</a>
            </UnauthenticatedTemplate>

          </div>
        </div>
      </div>
    </>
  );
}
