import { useRef } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Header = () => {

    const { setInput, input } = useAppContext();
    const inputRef = useRef();

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setInput(inputRef.current.value);
    }

    const onClear = () => {
        setInput('');
        inputRef.current.value = '';
    }

    return (
        <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
            <div className='text-center mt-24 mb-12'>
                
                {/* AI Feature Badge */}
                <div className='inline-flex items-center justify-center gap-2.5 px-5 py-1.5 mb-6 border border-sky-400/30 bg-sky-500/10 rounded-full text-xs font-semibold text-sky-600 tracking-wide uppercase'>
                    <p>New: AI-powered writing assistant</p>
                    <img src={assets.star_icon} alt="" className='w-3 animate-pulse' />
                </div>
                
                {/* Main Headline - Rewritten to sound like an elite, premium landing page */}
                <h1 className='text-4xl sm:text-7xl font-extrabold tracking-tight text-slate-800 leading-tight sm:leading-[1.15]'>
                    Publish your passions, <br />
                    your{' '}
                    <span className='bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent'>
                        own way.
                    </span>
                </h1>
                
                {/* Subtext Paragraph - Elevated, engaging copy */}
                <p className='my-6 sm:my-8 max-w-2xl m-auto text-sm sm:text-base text-slate-500 leading-relaxed'>
                    Welcome to BlogWorld—the ultimate space to draft your ideas, amplify your voice, 
                    and connect with readers globally. No restrictions, no filters. Just your words, beautifully packaged.
                </p>
                
                {/* Modern Pill-Shaped Search Form */}
                <form onSubmit={onSubmitHandler} className='flex justify-between max-w-xl max-sm:scale-90 mx-auto border border-slate-200 bg-white/80 backdrop-blur-md rounded-full shadow-lg shadow-sky-500/5 overflow-hidden p-1.5 transition-all focus-within:border-sky-400 focus-within:shadow-sky-500/10'>
                    <input 
                        ref={inputRef} 
                        type="text" 
                        placeholder='Explore stories, authors, or topics...' 
                        className='w-full pl-5 outline-none text-slate-700 placeholder-slate-400 bg-transparent text-sm sm:text-base' 
                        required 
                    />
                    <button 
                        type='submit' 
                        className='bg-gradient-to-r from-sky-500 to-blue-500 text-white font-semibold px-8 py-2.5 rounded-full hover:from-sky-600 hover:to-blue-600 transition-all active:scale-95 cursor-pointer shadow-sm text-sm sm:text-base'
                    >
                        Search
                    </button>
                </form>
            </div>
            
            {/* Clear Search Action Button */}
            <div className='text-center h-6'>
                {input && (
                    <button 
                        onClick={onClear} 
                        className='border border-slate-200 bg-white text-slate-500 hover:text-sky-500 font-medium text-xs py-1.5 px-4 rounded-full shadow-sm hover:border-sky-300 transition-all cursor-pointer'
                    >
                        Clear Search
                    </button>
                )}
            </div>
            
            <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-40 mix-blend-multiply pointer-events-none' />
        </div>
    )
}

export default Header;