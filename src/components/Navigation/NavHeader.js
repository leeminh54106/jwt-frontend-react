import React, { useEffect, useState, useContext } from 'react';
import './Nav.scss';
import { Link, NavLink, useLocation, useHistory } from 'react-router-dom';
import { UserContext } from "../../context/UserContext";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from "../img/logo.svg";
import { logoutUser } from '../../services/userService';
import { toast } from 'react-toastify';


const NavHeader = (props) => {
    const { user, logoutContext } = useContext(UserContext);
    const history = useHistory();
    // const [isShow, setIsShow] = useState(true);
    let location = useLocation();
    // useEffect(() => {
    //     if (location.pathname === '/login') {
    //         setIsShow(false)
    //     }
    // }, []);
    const handleLogout = async () => {
        let data = await logoutUser();
        localStorage.removeItem('jwt');
        logoutContext();
        if (data && +data.EC === 0) {
            toast.success('log out succeed...');
            history.push('/login');
        } else {
            toast.error(data.EM);
        }
    }
    if (user && user.isAuthenticated === true || location.pathname === '/' || location.pathname === '/about') {
        return (
            <>
                {/* <div>

                    <div className="topnav">
                        <NavLink to="/" exact>Home</NavLink>
                        <NavLink to="/users">Users</NavLink>
                        <NavLink to="/projects">Projects</NavLink>
                        <NavLink to="/about">About</NavLink>
                    </div>

                </div> */}
                <div className='nav-header'>
                    <Navbar expand="lg" className="bg-body-tertiary" bg='header'>
                        <Container>
                            <Navbar.Brand>
                                <img
                                    src={logo}
                                    width="50"
                                    height="50"
                                    className="d-inline-block align-top"
                                    alt="React Bootstrap logo"
                                />
                                <span className="react-text">React</span>
                            </Navbar.Brand>
                            <Navbar.Toggle aria-controls="basic-navbar-nav" />
                            <Navbar.Collapse id="basic-navbar-nav">
                                <Nav className="me-auto">
                                    <Nav.Link as={NavLink} to="/" exact>Home</Nav.Link>
                                    <Nav.Link as={NavLink} to="/users">Users</Nav.Link>
                                    <Nav.Link as={NavLink} to="/roles">Roles</Nav.Link>
                                    <Nav.Link as={NavLink} to="/group-role">Group-Role</Nav.Link>
                                    <Nav.Link as={NavLink} to="/projects">Projects</Nav.Link>
                                    <Nav.Link as={NavLink} to="/about">About</Nav.Link>

                                </Nav>
                                <Nav>
                                    {user && user.isAuthenticated === true
                                        ?
                                        <>
                                            <Nav.Link href="#deets">Welcome {user.account.username} !</Nav.Link>
                                            <NavDropdown title="Settings" id="basic-nav-dropdown">
                                                <NavDropdown.Item>Change Password</NavDropdown.Item>
                                                <NavDropdown.Divider />
                                                <NavDropdown.Item>
                                                    <span onClick={() => handleLogout()}>Log out</span>
                                                </NavDropdown.Item>
                                            </NavDropdown>
                                        </>
                                        :
                                        <Nav.Link to='/login'>
                                            Login
                                        </Nav.Link>}

                                </Nav>
                            </Navbar.Collapse>
                        </Container>
                    </Navbar>
                </div>
            </>
        );
    }
    else {
        return <></>
    }

}

export default NavHeader;
