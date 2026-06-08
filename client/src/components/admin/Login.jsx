import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {

const {axios, setToken} =useAppContext();
    
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post('/api/admin/login', { email, password })

            if (data.success) {
                setToken(data.token)
                localStorage.setItem('token', data.token)
                axios.defaults.headers.common['Authorization'] = data.token;
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
    }
}

    return (
    <div className='relative flex items-center justify-center h-screen bg-slate-50/50 overflow-hidden'>
        {/* Dynamic Abstract Decorative Background */}
        <div className='absolute top-[-15%] left-[-10%] w-[600px] h-[600px] bg-sky-400/10 rounded-full blur-3xl pointer-events-none' />
        <div className='absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-3xl pointer-events-none' />

        {/* Scaled Up Premium Content Form Card */}
        <div className='w-full max-w-md p-10 max-md:m-6 bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-2xl shadow-sky-500/5 rounded-[2rem] z-10 transition-all'>
            <div className='flex flex-col items-center justify-center'>
                
                {/* Bigger Branding Block Header */}
                <div className='w-full pb-6 text-center'>
                    <h1 className='text-4xl sm:text-5xl font-black text-slate-800 tracking-tight mb-2.5'>
                        <span className='bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent'>
                            Admin
                        </span> Login
                    </h1>
                    <p className='text-sm font-medium text-slate-400 leading-relaxed max-w-sm mx-auto'>
                        Enter your credentials to access admin workspace.
                    </p>
                </div>

                {/* Interactive Submission Form Layout */}
                <form onSubmit={handleSubmit} className='mt-4 w-full text-slate-700 space-y-6'>
                    
                    {/* User Identifier Grid Block */}
                    <div className='flex flex-col'>
                        <label className='text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 ml-1'>
                            Email Address
                        </label>
                        <input 
                            onChange={e => setEmail(e.target.value)} 
                            value={email} 
                            type="email" 
                            required 
                            placeholder='name@blogworld.com' 
                            className='w-full p-4 border border-slate-200 bg-white/50 rounded-2xl outline-none text-base text-slate-700 placeholder-slate-400 focus:border-sky-400 focus:bg-white transition-all shadow-sm' 
                        />
                    </div>

                    {/* Safety Verification Access Grid Block */}
                    <div className='flex flex-col'>
                        <label className='text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 ml-1'>
                            Password
                        </label>
                        <input 
                            onChange={e => setPassword(e.target.value)} 
                            value={password} 
                            type="password" 
                            required 
                            placeholder='••••••••' 
                            className='w-full p-4 border border-slate-200 bg-white/50 rounded-2xl outline-none text-base text-slate-700 placeholder-slate-400 focus:border-sky-400 focus:bg-white transition-all shadow-sm' 
                        />
                    </div>

                    {/* Integrated Premium Action Physics Button */}
                    <button 
                        type='submit' 
                        className='w-full py-4 font-bold bg-gradient-to-r from-sky-500 to-blue-500 text-white text-base rounded-2xl cursor-pointer hover:from-sky-600 hover:to-blue-600 active:scale-[0.98] transition-all shadow-md shadow-sky-500/10 mt-2'
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    </div>
)
}

export default Login