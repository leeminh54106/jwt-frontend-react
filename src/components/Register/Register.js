import React, { useEffect, useState, useContext } from 'react';
import { useHistory, Link } from "react-router-dom";
import './Register.scss';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { registerNewUser } from '../../services/userService';
import { UserContext } from '../../context/UserContext';

function Register(props) {
    const { user } = useContext(UserContext);

    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const defaultValidInput = {
        isValidEmail: true,
        isValidPhone: true,
        isValidPassword: true,
        isValidConfirmPassword: true
    };
    const [objectCheckInput, setObjectCheckInput] = useState(defaultValidInput);


    let history = useHistory();
    const handleLogin = () => {
        history.push("/login");
    }

    const handleRegister = async () => {
        let check = isValidInputs();
        if (check) {
            let serverData = await registerNewUser(email, phone, username, password);
            if (+serverData.EC === 0) {
                toast.success(serverData.EM);
                history.push("/login");
            } else {
                toast.error(serverData.EM);
            }
        }
    }

    useEffect(() => {
        // fetch("http://localhost:8080/api/test-api")
        //     .then(res => res.json())
        //     .then(data => console.log("Fetch data:", data))
        //     .catch(err => console.error("Fetch error:", err));

        // axios.get("http://localhost:8080/api/v1/test-api").then(data => {
        //     console.log("check data axios: ", data)
        // })
        if (user && user.isAuthenticated) {
            history.push('/');
        }
    }, []);

    const isValidInputs = () => {
        setObjectCheckInput(defaultValidInput);
        if (!email) {
            toast.error("Email is required");
            setObjectCheckInput({ ...defaultValidInput, isValidEmail: false });
            return false;
        }
        let reg = /\S+@\S+\.\S+/;
        if (!reg.test(email)) {
            toast.error("Please enter a vaild email address");
            setObjectCheckInput({ ...defaultValidInput, isValidEmail: false });
            return false;
        }
        if (!phone) {
            toast.error("Phone is required");
            setObjectCheckInput({ ...defaultValidInput, isValidPhone: false });
            return false;
        }
        if (!password) {
            toast.error("password is required");
            setObjectCheckInput({ ...defaultValidInput, isValidPassword: false });
            return false;
        }
        if (password !== confirmPassword) {
            toast.error("Your password is not the same");
            setObjectCheckInput({ ...defaultValidInput, isValidConfirmPassword: false });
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
                            <Link to='/'><span title='Return to HomePage'>QuangLM</span></Link>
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
                            <input type='text' className={objectCheckInput.isValidEmail ? 'form-control' : 'form-control is-invalid'} placeholder='Email address or phone number'
                                value={email} onChange={(event) => setEmail(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Phone:</label>
                            <input type='text' className={objectCheckInput.isValidPhone ? 'form-control' : 'form-control is-invalid'} placeholder='Phone number'
                                value={phone} onChange={(event) => setPhone(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Username:</label>
                            <input type='text' className='form-control' placeholder='Username'
                                value={username} onChange={(event) => setUsername(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Password:</label>
                            <input type='password' className={objectCheckInput.isValidPassword ? 'form-control' : 'form-control is-invalid'} placeholder='password'
                                value={password} onChange={(event) => setPassword(event.target.value)} />
                        </div>
                        <div className='form-group'>
                            <label>Re-enter password:</label>
                            <input type='password' className={objectCheckInput.isValidConfirmPassword ? 'form-control' : 'form-control is-invalid'} placeholder='Re-enter password'
                                value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
                        </div>
                        <button className='btn btn-primary' onClick={() => handleRegister()}>Register</button>
                        <hr />
                        <div className='text-center'>
                            <button className='btn btn-success' onClick={() => handleLogin()}>
                                Already have an account?
                            </button>
                            <div className='mt-3 return'>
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

export default Register;