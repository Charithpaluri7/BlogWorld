const Newsletter = () => {
  return (
    <div className='flex flex-col items-center justify-center text-center my-32 px-4'>
        
        {/* Premium Animated Heading */}
        <h1 className='text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-800 mb-3'>
            Never Miss an{' '}
            <span className='bg-gradient-to-r from-sky-500 to-cyan-400 bg-clip-text text-transparent'>
                Update!
            </span>
        </h1>
        
        {/* Elevated Copywriting */}
        <p className='text-sm sm:text-base text-slate-500 max-w-md mx-auto mb-8 leading-relaxed'>
            Join the BlogWorld community. Get premium articles, fresh tech trends, and exclusive insights delivered straight to your inbox.
        </p>
        
        {/* Modern Pill-Shaped Subscription Input */}
        <form className='flex items-center justify-between max-w-xl w-full border border-slate-200 bg-white/80 backdrop-blur-md rounded-full shadow-lg shadow-sky-500/5 p-1.5 transition-all focus-within:border-sky-400 focus-within:shadow-sky-500/10'>
            <input 
                className='w-full pl-5 outline-none text-slate-700 placeholder-slate-400 bg-transparent text-sm sm:text-base' 
                type="email" 
                placeholder='Enter your email address' 
                required 
            />
            <button 
                type='submit' 
                className='bg-gradient-to-r from-sky-500 to-blue-500 text-white font-semibold md:px-10 px-6 py-3 rounded-full hover:from-sky-600 hover:to-blue-600 transition-all active:scale-95 cursor-pointer shadow-sm text-sm sm:text-base shrink-0'
            >
                Subscribe
            </button>
        </form>
    </div>
  )
}

export default Newsletter