import React, { useEffect, useState, useContext } from 'react';
import './Nav.scss';
import { NavLink, useLocation } from 'react-router-dom';
import { UserContext } from "../../context/UserContext";

const NavHeader = (props) => {
    const { user } = useContext(UserContext);

    // const [isShow, setIsShow] = useState(true);
    let location = useLocation();
    // useEffect(() => {
    //     if (location.pathname === '/login') {
    //         setIsShow(false)
    //     }
    // }, []);
    if (user && user.isAuthenticated === true || location.pathname === '/') {
        return (
            <>
                <div>

                    <div className="topnav">
                        <NavLink to="/" exact>Home</NavLink>
                        <NavLink to="/users">Users</NavLink>
                        <NavLink to="/projects">Projects</NavLink>
                        <NavLink to="/about">About</NavLink>
                    </div>

                </div>
            </>
        );
    }
    else {
        return <></>
    }

}

export default NavHeader;
