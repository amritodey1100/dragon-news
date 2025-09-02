import React from "react";
import { NavLink } from "react-router";
import userIcon from "../assets/user.png";
const Navbar = () => {
  return (
    <div className="flex items-center">
      <div className="nav px-3 py-2 space-x-6 flex-1 text-center">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/career">Career</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
      <div className="login flex gap-3 ">
        <div>
          <img src={userIcon} alt="" />
        </div>
        <button className="btn btn-neutral rounded-none">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
