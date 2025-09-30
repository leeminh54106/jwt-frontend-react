import { useEffect } from 'react';
import { useHistory } from "react-router-dom";

export const Users = (props) => {
    let history = useHistory();

    useEffect(() => {
        let session = sessionStorage.getItem('account');
        if (!session) {
            history.push('/login');
        }
    }, []);
    return (
        <div>
            users component
        </div>
    )
}