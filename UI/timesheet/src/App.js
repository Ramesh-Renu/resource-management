import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import useAuth from "./hooks/useAuth";
import './styles/index.scss';
import Timesheet from "./pages/Timesheet/Timesheet";
// import { issetLocalAuth, setUser } from "./core/storage.utils";
import { UserRole } from "./core/constants";

const Layout = lazy(() => import("./components/Layout/Layout"));
const Home = lazy(() => import("./pages/Home/Home"));
const Login = lazy(()=> import('./pages/Login/Login'));

const App = () => {
  
  const [{data: auth}] = useAuth();
  return (
    <Suspense>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/" element={ <Layout /> }>
          <Route path="home" element={<Home />} />
          <Route index path="timesheet" element={<Timesheet />} />
          <Route index path="browse" element={<Home />} />
          <Route index path="folder" element={<Home />} />
          <Route index path="users" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  );
};  

export default App;