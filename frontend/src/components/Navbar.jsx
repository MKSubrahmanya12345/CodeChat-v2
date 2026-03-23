import React from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import { Code2, LogOut, User } from "lucide-react";

const Navbar = () => {
  const { authUser, logout } = useAuthStore();

  return (
    <div className="navbar bg-base-100 border-b border-base-300 px-4 md:px-8">
      <div className="flex-1">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter">
          <Code2 className="text-primary size-7" />
          <span>CodeChat <span className="text-primary">v2</span></span>
        </Link>
      </div>
      <div className="flex-none gap-4">
        {authUser && (
          <>
            <Link to="/wizard" className="btn btn-primary btn-sm rounded-lg shadow-sm">
                Execute Architecture
            </Link>
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar border border-base-300">
                <div className="w-10 rounded-full flex items-center justify-center bg-base-200 uppercase">
                  {authUser.fullName?.[0] || <User className="size-5" />}
                </div>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 border border-base-300">
                <li className="opacity-50 px-3 py-2 text-xs font-bold uppercase">{authUser.email}</li>
                <div className="divider my-0"></div>
                <li><button onClick={logout} className="text-error"><LogOut className="size-4" /> Disconnect</button></li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
