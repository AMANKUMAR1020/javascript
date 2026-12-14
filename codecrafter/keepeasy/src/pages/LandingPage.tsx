import { Link } from "react-router"


export default function LandingPage(){
    return(
    <div className="w-full flex justify-between">
        <Link to={"/login"} className="p-2 m-2 w-20 h-25 text-slate-600 rounded-lg border border-sky-500 bg-transparent hover:bg-slate-900 hover:text-white delay-150 duration-200">
            <button title="login">
                Login
            </button>
        </Link>
        
        <Link to={"/register"} className="p-2 m-2 w-20 h-25 text-slate-600 rounded-lg border border-sky-500 bg-transparent hover:bg-slate-900 hover:text-white delay-150 duration-200">
            <button title="Sigin">
                Sigin
            </button>
        </Link>
        
        <Link to={"/dev"} className="p-2 m-2 w-20 h-25 text-slate-600 rounded-lg border border-sky-500 bg-transparent hover:bg-slate-900 hover:text-white delay-150 duration-200">
            <button title="dev">
                dev
            </button>
        </Link>
    </div>
    )
}