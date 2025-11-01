import React, { useEffect, useState, useContext } from 'react';
import { useHistory, Link } from "react-router-dom";
import './Login.scss';
import { toast } from 'react-toastify';
import { loginUser } from '../../services/userService';
import { UserContext } from '../../context/UserContext';

function Login(props) {
    const { user, loginContext } = useContext(UserContext);

    let history = useHistory();
    const [valueLogin, setValueLogin] = useState("");
    const [password, setPassword] = useState("");
    const defaultObjValidInput = {
        isValidValueLogin: true,
        isValidPassword: true
    }
    const [objValidInput, setObjValidInput] = useState(defaultObjValidInput);
    const handleLogin = async () => {
        setObjValidInput(defaultObjValidInput);
        if (!valueLogin) {
            setObjValidInput({ ...defaultObjValidInput, isValidValueLogin: false });
            toast.error("Please enter your email address or phone  number");
            return;
        }
        if (!password) {
            setObjValidInput({ ...defaultObjValidInput, isValidPassword: false });
            toast.error("Please enter your password");
            return;
        }
        let response = await loginUser(valueLogin, password);
        if (response && +response.EC === 0) {
            //success
            let groupWithRoles = response.DT.groupWithRoles;
            let email = response.DT.email;
            let username = response.DT.username;
            let token = response.DT.access_token;

            let data = {
                isAuthenticated: true,
                token,
                account: { groupWithRoles, email, username }
            }

            // sessionStorage.setItem('account', JSON.stringify(data));
            localStorage.setItem('jwt', token);
            loginContext(data);

            history.push('/users');
            // window.location.reload();
        }
        if (response && +response.EC !== 0) {
            //error
            toast.error(response.EM);
        }
    }
    const handleNewAccount = () => {
        history.push("/register");
    }

    const handlePressEnter = (e) => {
        if (e.charCode === 13 && e.code === 'Enter') {
            handleLogin();
        }
    }

    // useEffect(() => {
    //     let session = sessionStorage.getItem('account');
    //     if (session) {
    //         history.push("/");
    //         window.location.reload();
    //     }
    // }, []);
    useEffect(() => {
        if (user && user.isAuthenticated) {
            history.push('/');
        }
    }, [])
    return (
        <div className='login-container'>
            <div className='container'>
                <div className='row px-3 px-sm-0'>
                    <div className='content-left d-none col-sm-7 d-sm-block'>
                        <div className='brand'>
                            <Link to='/'><span title='Return to HomePage'>QuangLM</span></Link>
                            QuangLM
                        </div>
                        <div className='detail'>
                            Đăng nhập gần đây.Nhấp vào ảnh của bạn hoặc thêm tài khoản.
                        </div>
                    </div>
                    <div className='content-right col-sm-5 col-12 d-flex flex-column gap-3 py-3'>
                        <div className='brand d-sm-none'>
                            QuangLM
                        </div>
                        <input type='text'
                            className={objValidInput.isValidValueLogin ? 'form-control' : 'is-invalid form-control'}
                            value={valueLogin} onChange={(e) => { setValueLogin(e.target.value) }}
                            placeholder='Email address or phone number' />
                        <input type='password'
                            className={objValidInput.isValidPassword ? 'form-control' : 'is-invalid form-control'}
                            value={password} onChange={(e) => { setPassword(e.target.value) }}
                            placeholder='password'
                            onKeyPress={(e) => handlePressEnter(e)} />
                        <button className='btn btn-primary' onClick={() => handleLogin()}>Login</button>
                        <span className='text-center'><a className='forgot-password' href='/#'>Forgot your password?</a></span>
                        <hr />
                        <div className='text-center'>
                            <button className='btn btn-success' onClick={() => handleNewAccount()}>
                                Create new account
                            </button>
                            <div className='mt-3-return'>
                                <Link to='/'>
                                    <i className='fa fa-arrow-circle-left'></i>
                                    <span title='Return to HomePage'>Return to HomePage</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;