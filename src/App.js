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
import { Scrollbars } from 'react-custom-scrollbars';


const App = () => {
  // const [account, setAccount] = useState({});

  // useEffect(() => {
  //   let session = sessionStorage.getItem('account');
  //   if (session) {
  //     setAccount(JSON.parse(session));
  //   }
  // }, []);
  const { user } = useContext(UserContext);
  const [scrollHeight, setScrollHeight] = useState(0)
  useEffect(() => {
    let windowHeight = window.innerHeight;
    setScrollHeight(windowHeight);
  }, [user]);

  return (
    <scrollHeight autoHide style={{ height: scrollHeight }} >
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
          autoClose={2000}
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
    </scrollHeight>
  );
}

export default App;
