import React, { useEffect, useState } from 'react';
import { useHistory } from "react-router-dom";
import './Register.scss';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Register(props) {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    let history = useHistory();
    const handleLogin = () => {
        history.push("/login");
    }

    const handleRegister = () => {
        let check = isValidInputs();
        let userData = { email, phone, username, password };
        console.log(">>>> check userData: ", userData);
    }

    useEffect(() => {
        // fetch("http://localhost:8080/api/test-api")
        //     .then(res => res.json())
        //     .then(data => console.log("Fetch data:", data))
        //     .catch(err => console.error("Fetch error:", err));
    }, []);

    const isValidInputs = () => {
        if (!email) {
            toast.error("Email is required");
            return false;
        }
        if (!phone) {
            toast.error("Phone is required");
            return false;
        }
        if (!password) {
            toast.error("password is required");
            return false;
        }
        if (password !== confirmPassword) {
            toast.error("Your password is not the same");
            return false;
        }
        let reg = /\S+@\S+\.\S+/;
        if (!reg.test(email)) {
            toast.error("Please enter a vaild email address");
            return false;
        }
        return true;
    }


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
                            <input type='text' className='form-control' placeholder='Email address or phone number'
                                value={email} onChange={(event) => setEmail(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Phone:</label>
                            <input type='text' className='form-control' placeholder='Phone number'
                                value={phone} onChange={(event) => setPhone(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Username:</label>
                            <input type='text' className='form-control' placeholder='Username'
                                value={username} onChange={(event) => setUsername(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Password:</label>
                            <input type='password' className='form-control' placeholder='password'
                                value={password} onChange={(event) => setPassword(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Re-enter password:</label>
                            <input type='password' className='form-control' placeholder='Re-enter password'
                                value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
                        </div>
                        <button className='btn btn-primary' onClick={() => handleRegister()}>Register</button>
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