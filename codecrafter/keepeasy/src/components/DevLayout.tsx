import { Link, Outlet } from "react-router-dom"

export default function DevLayout(){
    return (
        <div className="container mx-auto p-4 mt-10 m-2 max-w-lg border border-1 border-purple-400 rounded-md">
            <p>Now you in DavLayout</p>
            <button onClick={()=>window.history.back()} className="border border-1 border-purple-500 rounded-md hover:bg-purple-500">Back</button>
            <Outlet/>
        </div>
    )
}