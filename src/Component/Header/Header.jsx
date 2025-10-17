import React from 'react';
import { Links, NavLink } from 'react-router';

const Header = () => {
    const Links = <>
                    <li><NavLink to='/'>Home</NavLink></li>
                    <li><NavLink to='about'>About</NavLink></li>
                    <li><NavLink to='contact'>Contact</NavLink></li>
                    <li><NavLink to='login'>Login</NavLink></li>
                    <li><NavLink to='registration'>Registration</NavLink></li>
                  </>
    return (
        <div className=" bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 text-white mx-auto px-5 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6 mb-0.5">
            <div className="navbar-start">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    {Links}
                </ul>
                </div>
                <a className="btn btn-ghost text-xl">Ruhul Amin 💎</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                {Links}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn">Button</a>
            </div>
        </div>
    );
};

export default Header;