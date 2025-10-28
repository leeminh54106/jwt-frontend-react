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


export const AppRoutes = (props) => {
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
                {/* <PrivateRoutes path='/projects' component={Project} /> */}
                <PrivateRoutes path='/roles' component={Role} />
                <PrivateRoutes path='/group-role' component={GroupRole} />

                <Route path="/login">
                    <Login />
                </Route>
                <Route path="/Register">
                    <Register />
                </Route>
                <Route path="/" exact>
                    home
                </Route>
                <Route path="*">
                    404 not found
                </Route>
            </Switch>
        </>
    )
}