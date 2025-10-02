import {
    Switch,
    Route
} from "react-router-dom";
import Login from '../components/Login/Login';
import { Users } from '../components/ManageUsers/Users';
import Register from '../components/Register/Register';
import { PrivateRoutes } from "./PrivateRoutes";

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