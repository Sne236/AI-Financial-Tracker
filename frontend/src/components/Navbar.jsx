import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore.js";
import { Bot } from "lucide-react";

const Navbar = () => {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="navbar bg-base-100 shadow-lg px-4 md:px-8">
      <div className="flex-1">
        <NavLink to="/" className="btn btn-ghost text-xl">
          Finance Tracker
        </NavLink>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal p-0 gap-1">
          {authUser ? (
            <>
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `btn btn-ghost btn-sm ${isActive ? "btn-active" : ""}`
                  }
                >
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/ai"
                  className={({ isActive }) =>
                    `btn btn-ghost btn-sm gap-1 ${isActive ? "btn-active" : ""}`
                  }
                >
                  <Bot size={16} />
                  AI Assistant
                </NavLink>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="btn btn-ghost btn-sm"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login" className="btn btn-ghost btn-sm">
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink to="/register" className="btn btn-ghost btn-sm">
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;