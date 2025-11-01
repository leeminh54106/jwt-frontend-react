import {
    Switch,
    Route
} from "react-router-dom";
import Login from '../components/Login/Login';
import { Users } from '../components/ManageUsers/Users';
import Register from '../components/Register/Register';
import { PrivateRoutes } from "./PrivateRoutes";
import Role from "../components/Role/Role";
import GroupRole from "../components/GroupRole/GroupRole";
import Home from "../components/pages/Home";
import About from "../components/pages/About";


export const AppRoutes = (props) => {
    const Project = () => {
        return (
            <div className="container mt-3">
                <h4>Todo...</h4>
            </div>
        )
    }
    return (
        <>
            <Switch>
                {/* <Route path="/project">
                    project
                </Route>
                <Route path="/Users">
                    <Users />
                </Route> */}
                <PrivateRoutes path='/users' component={Users} />
                <PrivateRoutes path='/projects' component={Project} />
                <PrivateRoutes path='/roles' component={Role} />
                <PrivateRoutes path='/group-role' component={GroupRole} />

                <Route path="/login">
                    <Login />
                </Route>
                <Route path="/register">
                    <Register />
                </Route>
                <Route path="/about">
                    <About />
                </Route>
                <Route path="/" exact>
                    <Home />
                </Route>
                <Route path="*">
                    <div className="container">404 Not Found...</div>
                </Route>
            </Switch>
        </>
    )
}