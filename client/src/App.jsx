import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Signup from './pages/signup';
import Home from './pages/Home';
import Scan from './pages/Scan';
import BreachChecker from './pages/BreachChecker';
import PasswordChecker from './pages/PasswordChecker';
import Navbar from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import History from './pages/URLHistory';
import Profile from './pages/Profile';
import VerifyEmail from './pages/VerifyEmail';
import About from './pages/About';
import Contact from './pages/Contact';
import ReportUrl from './pages/ReportUrl';
import ResetPassword from './pages/ResetPassword';
import ForgotPassword from './pages/ForgetPassword';
import EditProfile from './pages/EditProfile'; // added: Navbar links to /profile/edit
// ...
function App() {
  return (
    <>
      <Navbar />
      <div className='pt-20'>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="/scan" element={<Scan />} />
        <Route path='/breach' element={<BreachChecker/>} />
        <Route path='/PasswordChecker' element={<PasswordChecker/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Contact' element={<Contact/>} />
        <Route path='/History' element={<History/>} />
        <Route path='/profile' element={<Profile/>} />
        <Route path='/profile/edit' element={<EditProfile/>} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path='/report' element={<ReportUrl />}/>
        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        <Route path='/reset-password' element={<ResetPassword/>}/>
        {/* <Route path='/PhishXAuth' element={<PhishXAuth/>}/> */}
      </Routes>
      </div>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      </>
  );
}
export default App;
