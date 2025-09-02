import React, { useContext, lazy, Suspense } from "react";
import { Route, Routes, Navigate } from 'react-router-dom';
import { UserContext } from "../../shared/contexts/user.context";
import useAuth from "hooks/useAuth";
const Layout = lazy(() => import("../../shared/layout/layout.component"));
const Login = lazy(() => import('../login/Login'));
const Register = lazy(() => import('../Register/Register'));
const FileUpload = lazy(() => import('../FileUpload/FileUpload'));
const Dashboard = lazy(() => import('../Dashboard/Dashboard'));
const Department = lazy(() => import('../Department/Department'));
const Reports = lazy(() => import('../Reports/Reports'));
const Productwise = lazy(() => import('../ProductWiseTime/Productwise'));
const BranchWiseTime = lazy(() => import('../BranchWiseTime/BranchWiseTime'));
const MonthWiseProduct = lazy(() => import('../MonthWiseProduct/MonthWiseProduct'));

const RouterLinks = () => {
    const { currentUser } = useContext(UserContext);
    const [{ data }, { setAuth }] = useAuth();
console.log('currentUser',data.accessToken);

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                {/* LOGIN PAGE */}
                <Route index element={!data.accessToken ? <Login /> : <Navigate to="/home" replace />} />
                {/* SIGNUP PAGE */}
                {/* <Route path="register" element={!currentUser ? <Register /> : <Navigate to="/home" replace />} /> */}

                <Route path="/" element={<Layout />}>
                    {/* HOME/DASHBOARD PAGE */}
                    <Route path="home" element={currentUser ? <Dashboard /> : <Navigate to="/" replace />} />

                    {/* TIMESHEET PAGE */}
                    <Route path="timesheet" element={currentUser ? <BranchWiseTime /> : <Navigate to="/" replace />} />

                    {/* PRODUCTWISE PAGE */}
                    <Route path="productwise" element={currentUser ? <Productwise /> : <Navigate to="/" replace />} />

                    {/* MONTHWISE PRODUCT PAGE */}
                    <Route path="monthwiseproduct" element={currentUser ? <MonthWiseProduct /> : <Navigate to="/" replace />} />

                    {/* FILE UPLOAD PAGE */}
                    <Route path="fileupload" element={currentUser ? <FileUpload /> : <Navigate to="/" replace />} />

                    {/* DEPARTMENT PAGE */}
                    <Route path="department" element={currentUser ? <Department /> : <Navigate to="/" replace />} />

                    {/* REPORTS PAGE */}
                    <Route path="reports" element={currentUser ? <Reports /> : <Navigate to="/" replace />} />
                </Route>
            </Routes>
        </Suspense>
    );
};

export default RouterLinks;
