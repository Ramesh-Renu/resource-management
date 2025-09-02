import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "bootstrap/dist/css/bootstrap.min.css";
import { MsalProvider } from "@azure/msal-react";
import i18n from "i18next";
import { msalInstanceB2C, msalInstanceORG } from "./authConfig";
import { getAuthType } from "utils/storage";
import { I18nextProvider, initReactI18next } from "react-i18next";
import translate_EN from "./translations/EN.json";
import { GlobalProvider } from "./store/context/GlobalProvider";
import ToastDialog from "shared/common/ToastDialog";
// TRANSLATOR
i18n.use(initReactI18next).init({
  interpolation: { escapeValue: false },
  lng: "en",
  resources: {
    en: { ...translate_EN },
  },
});
const activeInstance =
  getAuthType() == "B2C" ? msalInstanceB2C : msalInstanceORG;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <MsalProvider instance={activeInstance}>
      <I18nextProvider i18n={i18n}>
        <GlobalProvider>
          <BrowserRouter>
          <ToastDialog />
            <App />
          </BrowserRouter>
        </GlobalProvider>
      </I18nextProvider>
    </MsalProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
