import React from 'react';
import { useHistory } from "react-router-dom";
import './Login.scss';
function Login(props) {
    let history = useHistory();
    const handleNewAccount = () => {
        history.push("/register");
    }
    return (
        <div className='login-container'>
            <div className='container'>
                <div className='row px-3 px-sm-0'>
                    <div className='content-left d-none col-sm-7 d-sm-block'>
                        <div className='brand'>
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
                        <input type='text' className='form-control' placeholder='Email address or phone number' />
                        <input type='password' className='form-control' placeholder='password' />
                        <button className='btn btn-primary'>Login</button>
                        <span className='text-center'><a className='forgot-password' href='/#'>Forgot your password?</a></span>
                        <hr />
                        <div className='text-center'>
                            <button className='btn btn-success' onClick={() => handleNewAccount()}>
                                Create new account
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;