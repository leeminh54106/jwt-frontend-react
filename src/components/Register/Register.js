import React, { useEffect } from 'react';
import { useHistory } from "react-router-dom";
import './Register.scss';
import axios from 'axios';

function Register(props) {
    let history = useHistory();
    const handleLogin = () => {
        history.push("/login");
    }
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => console.log("Fetch data:", data))
            .catch(err => console.error("Fetch error:", err));
    }, []);
    return (
        <div className='register-container'>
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
                        <div className='form-group'>
                            <label>Email:</label>
                            <input type='text' className='form-control' placeholder='Email address or phone number' />
                        </div>
                        <div className='form-group'>
                            <label>Phone:</label>
                            <input type='text' className='form-control' placeholder='Phone number' />
                        </div>
                        <div className='form-group'>
                            <label>Username:</label>
                            <input type='text' className='form-control' placeholder='Username' />
                        </div>
                        <div className='form-group'>
                            <label>Password:</label>
                            <input type='password' className='form-control' placeholder='password' />
                        </div>
                        <div className='form-group'>
                            <label>Re-enter password:</label>
                            <input type='password' className='form-control' placeholder='Re-enter password' />
                        </div>
                        <button className='btn btn-primary'>Register</button>
                        <hr />
                        <div className='text-center'>
                            <button className='btn btn-success' onClick={() => handleLogin()}>
                                Already have an account?
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;