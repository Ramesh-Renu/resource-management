import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Spinner from "component/spinner/spinner.component";
import "./styles/index.scss";
const Layout = lazy(() => import("shared/layout/layout.component"));
const Login = lazy(() => import("component/login/Login"));
const FileUpload = lazy(() => import("component/FileUpload/FileUpload"));
const Dashboard = lazy(() => import("component/Dashboard/Dashboard"));
const Department = lazy(() => import("component/Department/Department"));
const Reports = lazy(() => import("component/Reports/Reports"));
const Productwise = lazy(() => import("component/ProductWiseTime/Productwise"));
const BranchWiseTime = lazy(() => import("component/BranchWiseTime/BranchWiseTime"));
const MonthWiseProduct = lazy(() =>  import("component/MonthWiseProduct/MonthWiseProduct"));
const NotFound = lazy(() => import("component/NotFound/NotFound"));


const App = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* HEADER WITH SIDE MENU LAYOUT */}
        <Route path="/" element={<Layout />}>
          <Route path="home" element={<Dashboard />} />
          <Route path="timesheet" element={<BranchWiseTime />} />
          <Route path="productwise" element={<Productwise />} />
          <Route path="monthwiseproduct" element={<MonthWiseProduct />} />
          <Route path="fileupload" element={<FileUpload />} />
          <Route path="department" element={<Department />} />
          <Route path="reports" element={<Reports />} />
          {/* 404 Not Found Route */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
