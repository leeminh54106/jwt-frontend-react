import NavHeader from './components/Navigation/NavHeader';
import './App.scss';
import {
  BrowserRouter as Router,
  Switch,
  Route
} from "react-router-dom";
import { ToastContainer, Bounce } from 'react-toastify';
import { useEffect, useState, useContext } from 'react';
import _ from 'lodash';
import { AppRoutes } from './routes/AppRoutes';
import { Rings } from 'react-loader-spinner';
import { UserContext } from './context/UserContext';


function App() {
  // const [account, setAccount] = useState({});

  // useEffect(() => {
  //   let session = sessionStorage.getItem('account');
  //   if (session) {
  //     setAccount(JSON.parse(session));
  //   }
  // }, []);
  const { user } = useContext(UserContext);
  return (

    <Router>
      {user && user.isLoading ?
        <div className='loading-container'>
          <Rings
            height="100"
            width="100"
            color='#1877f2'
            ariaLabel='loading'
          />
          <div>Loading data...</div>
        </div>
        :
        <>
          <div className='app-header'>
            <NavHeader />
          </div>
          <div className="app-container">
            <AppRoutes />
          </div>
        </>

      }

      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </Router>
  );
}

export default App;
