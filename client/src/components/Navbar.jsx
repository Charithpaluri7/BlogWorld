import react from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import { useNavigate } from 'react-router'

const Navbar = () => {

    const { navigate, token } = useAppContext()

    return (
        <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
            
            {/* Logo and Brand Name Container */}
            <div onClick={() => navigate('/')} className='flex items-center gap-2.5 cursor-pointer group'>
                <img src="/fav.svg" alt="logo" className='w-9 h-9 sm:w-11 sm:h-11 transition-transform group-hover:scale-105' />
                <span className='text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent tracking-tight'>
                    BlogWorld
                </span>
            </div>

            {/* Lighter, Vibrant Blue Button */}
            <button 
                onClick={() => navigate('/admin')} 
                className='flex items-center gap-2 rounded-full text-sm font-semibold cursor-pointer bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white px-10 py-2.5 shadow-md shadow-sky-500/20 transition-all active:scale-95'
            >
                {token ? 'Dashboard' : 'Login'}
                <img src={assets.arrow} alt="arrow" className='w-3' />
            </button>
        </div>
    )
}

export default Navbar