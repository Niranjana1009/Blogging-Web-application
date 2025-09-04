import React from 'react'
import { Outlet } from 'react-router-dom'
import { assets } from '../../assets/assets'
import Sidebar from '../../components/admin/Sidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {

  const {axios, setToken, navigate} = useAppContext();
  const logout = () => {
    localStorage.removeItem('token');
    axios.defaults.headers.common['Authorization'] = null;
    setToken(null);
    navigate('/');
  }

  return (
    <>
    <div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 border-b border-gray-200'>
        <img 
          src={assets.logo} 
          alt="Logo" 
          className="w-32 cursor-pointer sm:w-40" 
          onClick={() => navigate('/')} 
        />
        <button 
          onClick={logout} 
          className="bg-primary text-white px-8 py-2 rounded-full cursor-pointer text-sm"
        >
          Logout
        </button>
    </div>

    <div className='flex h-[calc(100vh-70px)]'>
      <Sidebar />
      <Outlet />

    </div>
    </>
  );
};

export default Layout;
