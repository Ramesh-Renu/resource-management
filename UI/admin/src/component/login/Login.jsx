import React, { useState, useEffect, useRef } from "react";
import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
  useMsal,
  useIsAuthenticated,
} from "@azure/msal-react";
import {
  loginRequestB2C,
  loginRequestORG,
  msalInstanceB2C,
  msalInstanceORG,
} from "../../authConfig";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import {
  setAuthToken,
  getAuthToken,
  setExpiresOn,
  setAuthType,
  getAuthType,
  getDeepLinkURL,
  setDeepLinkURL,
  setActiveWorkSpace,
} from "../../utils/storage";
import loginBanner from "../../assets/images/login-banner.svg";
import Spinner from "../../component/spinner/spinner.component";
import { useTranslation } from "react-i18next";
import Unauthorized from "../Unauthorized/Unauthorized";
import useToast from "../../hooks/useToast";

export default function Login() {
  const { showToast } = useToast();
  const { instance, inProgress, accounts } = useMsal();
  const [{ data }, { setAuth, getUserInfoData }] = useAuth();
  const [isTokenSuccess, setIsTokenSuccess] = useState();
  const isAuthenticatedToken = !!getAuthToken();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeForm, setActiveForm] = useState("login");
  const [activateSignUpSuccess, setActivateSignUpSuccess] = useState(false);
  const [euButtonHide, setEuButtonHide] = useState(false);
  const [isRequestFailed, setIsRequestFailed] = useState(false);
  
  /** AD Login Redirection */
  const handleLogin = (actionType, loginType) => {
    const activeInstance = loginType != 1 ? msalInstanceB2C : msalInstanceORG;
    if (actionType === "popup") {
      activeInstance.loginPopup(loginRequestORG).catch((e) => {
        console.log(e);
      });
    } else if (actionType === "redirect") {
      if (loginType !== 1) {
        setAuthType("B2C");
        // activeInstance.loginPopup();
        activeInstance.loginRedirect(loginRequestB2C).catch((e) => {
          console.log(e);
        });
        setEuButtonHide(true);
      } else {
        setAuthType("ORG");
        activeInstance.loginRedirect(loginRequestORG).catch((e) => {
          console.log(e);
        });
      }
    }
  };

  /** Used to get - Access Token using account scope */
  const isAuthenticated = useIsAuthenticated();

  useEffect(() => {
    if (isAuthenticated) {
      const activeInstance =
        getAuthType() == "B2C" ? msalInstanceB2C : msalInstanceORG;
      const activeLoginRequest =
        getAuthType() == "B2C" ? loginRequestB2C : loginRequestORG;
      activeInstance
        .acquireTokenSilent({ ...activeLoginRequest, account: accounts[0] })
        .then((response) => {
          const authToken = getAuthToken();
          if (!authToken) {
            showToast({
              title: `${t("common.welcome")}!`,
              message: `${t("login.success_msg")}!`,
              variant: "success",
            });
          }
          setAuth(response.accessToken);
          setAuthToken(response.accessToken);
          setExpiresOn(response.idTokenClaims.exp);
          setIsTokenSuccess(true);
        })
        .catch((error) => {
          console.error("Token refresh failed", error);
          unAuthorizedUserRequestFailed();
        });
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isTokenSuccess && data?.accessToken) {
      getUserInfoData();
    }
  }, [isTokenSuccess]);

  useEffect(() => {    
    console.log('data',data);
    
    if (isAuthenticatedToken) {
      if (data && data.details) {
        let redirectURL = getDeepLinkURL();
        if (redirectURL) {
          setDeepLinkURL();
          navigate(`${redirectURL}`);
        } else if (data.details.is_active) {
          if (
            data?.details.isSuperAdmin ||
            data?.details?.roleHierarchy === 1
          ) {
            navigate(`/home`);
          } else {
        console.log('data.details',navigate(`/home`));
        
            navigate(`/home`);
          }
        } else {
          unAuthorizedUser();
          return;
        }
      } else {
        // DONT REMOVE - NEEDED FOR LOGGED IN USER
        // getUserInfoData()
        //   .then((res) => {
        //     if (res.type === "userInfo/rejected") {
        //       setIsRequestFailed(true);
        //     }
        //   })
        //   .catch((error) => {
        //     console.error("error", error);
        //   });
        return;
      }
    }
  }, [data]);

  const unAuthorizedUserRequestFailed = () => {
    setAuth("");
    setAuthToken("");
    setExpiresOn("");
    setActiveWorkSpace("");
    setIsRequestFailed(false);
    instance.logoutPopup({
      postLogoutRedirectUri: "/",
    });
  };

  const unAuthorizedUser = () => {
    showToast({
      message: t("login.inactive_user"),
      variant: "danger",
    });
    setAuth("");
    setAuthToken("");
    setExpiresOn("");
    setActiveWorkSpace("");
    instance.logoutPopup({
      postLogoutRedirectUri: "/",
    });
  };

  /** AUTO FOCUS ON FIRST INPUT FIELD */
  const inputRef = useRef(null);
  useEffect(() => {
    if (activeForm && inputRef.current) {
      inputRef.current.focus();
    }
  }, [activeForm]);

  return (
    <>
      {!isAuthenticated && (
        <div className="login-page">
          <div className="login-form">
            <div className="login-form-banner">
              <img src={loginBanner} alt="Login" />
            </div>
            <div className="login-form-container">
              {!activateSignUpSuccess && (
                <p className="login-form-container-title">
                  {t("common.welcome")}!
                </p>
              )}
              {activeForm && activeForm == "login" && (
                <>
                  <AuthenticatedTemplate>
                    <button className="login-form-container-button">
                      <span>{t("common.loading")}...</span>
                    </button>
                  </AuthenticatedTemplate>
                  <UnauthenticatedTemplate>
                    <div className="login-form-container-button">
                      {/* LOGIN BUTTON */}
                      {!euButtonHide && (
                        <button
                          className="login-form-container-button-common"
                          onClick={() => handleLogin("redirect", 1)}
                          disabled={inProgress === "login" && true}
                        >
                          {inProgress === "login" ? (
                            <span>{t("login.inprogress")}....</span>
                          ) : (
                            <span>{t("login.with_eurolandID")}</span>
                          )}
                        </button>
                      )}
                    </div>
                  </UnauthenticatedTemplate>
                </>
              )}
            </div>
          </div>
        </div>
      )}{" "}
      {isAuthenticated && !isRequestFailed && <Spinner />}
      {isRequestFailed && (
        <Unauthorized unAuthorizedUser={unAuthorizedUserRequestFailed} />
      )}
    </>
  );
}
