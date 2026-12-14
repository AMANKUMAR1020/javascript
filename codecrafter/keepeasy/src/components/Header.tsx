import { ReactElement, useEffect, useState } from "react";
import { Hamburger, KeyRound, List, LogIn, LogOut, NotebookPen, StickyNote, User } from 'lucide-react';
import { supabase } from "../utils/supabase";

export interface NavRoute {
  id?: string;
  name: string;
  icon: React.ReactElement;
  active: boolean;
  action: () => void;
}

export default function Header() {
  const [signoutOption, setSignoutOption] = useState(false);
  const [mobileNavbar, setMobileNavbar] = useState(false);
  const [showMobileNavbar, setShowMobileNavbar] = useState(false);

  const navRoute: NavRoute[] = [
    {
      name: 'login',
      icon: <KeyRound />,
      active: true,
      action: () => { window.location.href = '/login'; }
    },
    {
      name: 'signUp',
      icon: <LogIn />,
      active: true,
      action: () => { window.location.href = '/register'; }
    },
    {
      name: 'dev',
      icon: <LogIn />,
      active: true,
      action: () => { window.location.href = '/dev'; }
    },
    {
      name: 'blogList',
      icon: <List />,
      active: true,
      action: () => { window.location.href = '/dev/blogs'; }
    },
    {
      name: 'profile',
      icon: <User />,
      active: true,
      action: () => { window.location.href = '/profile'; }
    },
    {
      name: 'newblog',
      icon: <NotebookPen />,
      active: true,
      action: () => { window.location.href = '/dev/new'; }
    },
    {
      name: 'blogIdOne',
      icon: <StickyNote />,
      active: true,
      action: () => { window.location.href = '/dev/blogs/1'; }
    },
    {
      name: 'editBlog',
      icon: <NotebookPen />,
      active: true,
      action: () => { window.location.href = '/dev/blogs/1/edit'; }
    },
    {
      name: 'signout',
      icon: <LogOut />,
      active: true,
      action: () => { setSignoutOption(!signoutOption) }
    },
  ];

  useEffect(() => {
    if (window.innerWidth <= 450) {
      setMobileNavbar(true);
    } else {
      setMobileNavbar(false);
    }
  }, []);

  return (
    <nav className="min-w-auto min-h-auto max-w-full max-h-20 w-auto h-auto flex justify-between">
      <h1
        className="h-10 w-10 p-2 m-2 font-bold text-2xl cursor-pointer"
        onClick={() => { window.location.href = '/' }}>
        KPE
      </h1>
      <div>
        {mobileNavbar
          ? <Hamburger onClick={() => setShowMobileNavbar(!showMobileNavbar)} />
          : <Navbar navRoute={navRoute} signoutOption={signoutOption} />}
      </div>

      {showMobileNavbar &&
        <MobileNavbar navRoute={navRoute} signoutOption={signoutOption} />
      }
    </nav>
  )
}

// ✅ Navbar Component
function Navbar({ navRoute, signoutOption }: { navRoute: NavRoute[], signoutOption: boolean }) {
  return (
    <div>
      <ul className="gap-4 p-1 m-2 flex flex-row items-center">
        {navRoute.map((nav, index) => (
          <li
            key={index}
            className="hover:font-semibold hover:underline cursor-pointer delay-150 duration-300 text-center"
            title={nav.name}
            onClick={nav.action}>
            <p>{nav.name}</p>
            <p>{nav.icon}</p>
          </li>
        ))}
        {signoutOption &&
          <SignoutOptions />
        }
      </ul>
    </div>
  );
}

// ✅ Mobile Navbar Component
function MobileNavbar({ navRoute, signoutOption }: { navRoute: NavRoute[], signoutOption: boolean }) {
  return (
    <div>
      <ul className="gap-4 p-1 m-2 flex flex-col items-start">
        {navRoute.map((nav, index) => (
          <li
            key={index}
            className="hover:font-semibold hover:underline cursor-pointer delay-150 duration-300 text-left"
            title={nav.name}
            onClick={nav.action}>
            <p>{nav.name} {nav.icon}</p>
          </li>
        ))}
        {signoutOption &&
          <SignoutOptions />
        }
      </ul>
    </div>
  );
}

// ✅ Reusable Signout Buttons
function SignoutOptions() {
  return (
    <div className="flex flex-row z-10 delay-150 duration-300 ">
      <button
        onClick={async () => { await supabase.auth.signOut(); window.location.href = '/'; }}
        className="p-2 m-2 w-28 text-slate-600 rounded-lg border border-sky-500 bg-transparent hover:bg-slate-900 hover:text-white delay-150 duration-200">
        SignOut Globally
      </button>

      <button
        onClick={async () => { await supabase.auth.signOut({ scope: 'local' }); window.location.href = '/'; }}
        className="p-2 m-2 w-28 text-slate-600 rounded-lg border border-sky-500 bg-transparent hover:bg-slate-900 hover:text-white delay-150 duration-200">
        SignOut Locally
      </button>
    </div>
  );
}








// import { Link } from "react-router-dom"

// const Header = () => {

//     return (
//         <header className="Header">
//             <h1>Redux Blog</h1>
//             <nav>
//                 <ul>
//                     <li><Link to="/">Home</Link></li>
//                     <li><Link to="post">Post</Link></li>
//                     <li><Link to="user">Users</Link></li>
//                 </ul>
//             </nav>
//         </header>
//     )
// }

// export default Header