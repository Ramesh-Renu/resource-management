import useAuth from "hooks/useAuth";
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation, useParams } from "react-router-dom";
import {
  setAuthToken,
  setExpiresOn,
  getExpiresOn,
  getAuthType,
  setAuthType,
  setActiveWorkSpace,
} from "utils/storage";
import {
  loginRequestB2C,
  loginRequestORG,
  msalInstanceB2C,
  msalInstanceORG,
} from "authConfig";
import { useTranslation } from "react-i18next";
import LogoAvatarShowLetter from "shared/common/LogoAvatarShowLetter";
import usePhotoSync from "hooks/usePhotoSync";
import { acquireTokenWithFallback } from "../../../utils/common";
import { useMsal } from "@azure/msal-react";

const Header = () => {
  const [showInfo, setShowInfo] = useState(false);
  const [{ data }, { setAuth }] = useAuth();
  const { t } = useTranslation();
  const popupRef = useRef(null);
  const { instance, accounts } = useMsal();
  const { photoSync } = usePhotoSync();
  const [profileLoading, setProfileLoading] = useState(false);

  /** INITIAL CALL */
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If the click is outside the popup, close it
      if (
        ((popupRef.current && !popupRef.current.contains(event.target)) ||
          popupRef.current == null) &&
        event.target.id !== "show_more_boards"
      ) {
        setShowInfo(false);
      }
    };
    // Attach the event listener to the document body
    document.addEventListener("click", handleClickOutside);

    // Cleanup the event listener when the component is unmounted
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  /** HANDLE SHOW/HIDE MENU ITEM BASED ON USER CLICK */
  const handleMenuItem = (e) => {
    // setShowNotify(false);
    const showPopup = showInfo ? !showInfo : true;
    if (e.type === "click" || e.key === "Enter") {
      setShowInfo(showPopup);
    }
  };

  /** USED TO RESET AND HIDE MENU */
  const handleReset = () => {
    setShowInfo(false);
    setShowNotify(false);
    setShowWPSwitch(false);
  };
  /** REFRESH TOKEN LOGIC */
  const refreshToken = () => {
    const isB2C = getAuthType() === "B2C";
    const activeInstance = isB2C ? msalInstanceB2C : msalInstanceORG;
    const activeLoginRequest = isB2C ? loginRequestB2C : loginRequestORG;

    acquireTokenWithFallback(activeInstance, accounts[0], activeLoginRequest)
      .then(({ accessToken, idTokenClaims }) => {
        setAuth(accessToken);
        setAuthToken(accessToken);
        setExpiresOn(idTokenClaims.exp);
      })
      .catch((error) => {
        console.error("Token refresh failed", error);
        userLogout();
      });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const expiresOn = getExpiresOn();
      if (expiresOn) {
        const currentTime = Math.floor(Date.now() / 1000);
        if (expiresOn - currentTime < 300) {
          // Refresh token if less than 5 minutes remaining
          refreshToken();
        }
      } else {
        userLogout();
      }
    }, 60000); // Check every 1 minute

    return () => clearInterval(interval);
  }, []);

  /** CLEARS TOKEN & LOGOUT USER */
  const userLogout = () => {
    setShowInfo(false);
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

  /** PROFILE PHOTO SYNC */
  const handleSync = async () => {
    setProfileLoading(true);
    const result = await photoSync({ userId: data.details.regId });
    if (result.type === "photoSync/fulfilled") {
      setProfileLoading(false);
    } else {
      setProfileLoading(false);
    }
  };

  return (
    <>
      <div className="header-content">
        <div className="header-content__headings">
          <div className="header-content__logo-title">
            <div className="header-content__logo">
              <span className="icon-euroland-icon"></span>
              {/* <img src={appLogo} alt="orion-logo" /> */}
            </div>
          </div>
        </div>
        <p className="header-content__logo-title">Resource Management</p>
        <div className="header-content__options">
          <div className="header-user-info" ref={popupRef}>
            <div className="user-info" onClick={handleMenuItem}>
              {data?.details?.displayName && (
                <LogoAvatarShowLetter
                  genaralData={data.details}
                  profilePhotoName={"photo"}
                  profileName={"displayName"}
                  outerClassName={"user-info__profile-pic"}
                  innerClassName={"user-icon-photo"}
                ></LogoAvatarShowLetter>
              )}
              <div
                className={`user-info__details ${
                  data.details?.displayName ? data.details?.displayName : "none"
                }`}
              >
                <p className="user-info__details-name" placeholder="User Name">
                  {data.details?.displayName
                    ? data.details?.displayName
                    : "User Name"}
                </p>
                <p className="user-info__details-role" placeholder="Role">
                  {data.details?.jobTitle ? data.details?.jobTitle : "Guest"}
                </p>
              </div>
            </div>
            {showInfo && (
              <div className="user-info__popup">
                <div className="user-info__popup-profile">
                  {data?.details?.displayName && (
                    <>
                      <LogoAvatarShowLetter
                        genaralData={data.details}
                        profilePhotoName={"photo"}
                        profileName={"displayName"}
                        outerClassName={"user-info__popup-profile-pic"}
                        innerClassName={"user-icon-photo"}
                      ></LogoAvatarShowLetter>
                      <button
                        aria-label="Sync Photo"
                        title="Sync Photo"
                        className={`icon-sync ${
                          profileLoading ? "loading" : ""
                        }`}
                        onClick={handleSync}
                      >
                        <svg
                          className="sync-icon"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                          fill="#00aaff"
                        >
                          <path d="M12 4V1L8 5l4 4V6c3.3 0 6 2.7 6 6s-2.7 6-6 6a6 6 0 0 1-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z" />
                        </svg>
                      </button>
                    </>
                  )}
                  <p
                    className="user-info__popup-profile-name"
                    placeholder="User Name"
                  >
                    {data.details?.displayName
                      ? data.details?.displayName
                      : "User Name"}
                  </p>
                </div>
                {data?.activeWorkSpace !== 3 && (
                  <div className="user-info__popup-menu" id="show_more_boards">
                    <NavLink
                      to="/settings"
                      className="user-info__popup-menu-settings"
                      onClick={handleReset}
                    >
                      {" "}
                      {t("layout.header.user_settings")}{" "}
                    </NavLink>
                  </div>
                )}
                <div className="user-info__popup-logout">
                  <NavLink
                    to="/"
                    className="user-info__popup-logout-btn"
                    onClick={userLogout}
                  >
                    {" "}
                    {t("layout.header.logout")}{" "}
                  </NavLink>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
