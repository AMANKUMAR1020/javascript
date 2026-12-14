import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import LandingPage from "../pages/LandingPage";
export default function Dashboard() {
  return (
    <div className="p-0 m-0 delay-150 duration-300 w-full h-full text-black bg-gradient-to-t from-gray-200 to-gray-100 dark:text-white dark:bg-gradient-to-t dark:from-slate-600 dark:via-slate-500 dark:to-slate-400">
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  );
}

