import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet } from 'react-router'
import Sidebar from '../../components/admin/Sidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {

    const {axios, setToken, navigate} = useAppContext()

    const logout = () => {
        localStorage.removeItem('token');
        axios.defaults.headers.common['Authorization'] = null;
        setToken(null);
        navigate('/')
    }

  return (
      <>
          <div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 border-b border-slate-100 bg-white'>
              <div
              onClick={() => navigate('/')}
              className='flex items-center gap-2.5 group cursor-pointer select-none'
              >
                <img
                src="/fav.svg"
                alt="logo"
                className='w-9 h-9 sm:w-10 sm:h-10 transition-transform group-hover:scale-105 duration-300' 
                />
                <span className='text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent tracking-tight'>
                    BlogWorld
                </span>
              </div>
              <button onClick={logout} className='text-sm font-semibold px-6 py-2 bg-gradient-to-r from-sky-500 to-blue-500 text-white rounded-full hover:from-sky-600 hover:to-blue-600 transition-all active:scale-95 shadow-sm shadow-sky-500/10 cursor-pointer' >Logout</button>
          </div>
          <div className='flex h-[calc(100vh-70px)]'>
              <Sidebar />
              <Outlet />
          </div>
      </>
  )
}

export default Layout