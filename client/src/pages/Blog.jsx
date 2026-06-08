import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { assets, blog_data, comments_data } from '../assets/assets';
import Navbar from '../components/Navbar';
import moment from 'moment';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-hot-toast';



const Blog = () => {

    const { id } = useParams()
    const { axios } = useAppContext()


    const [data, setData] = useState(null);
    const [comments, setComments] = useState([]);

    const [name, setName] = useState('');
    const [content, setContent] = useState('');


const fetchBlogData = async () => {
    try {
        const { data } = await axios.get(`/api/blog/${id}`)
        data.success ? setData(data.blog) : toast.error(data.message)
    } catch (error) {
        toast.error(error.message)
    }
}
    const fetchComments = async () => {
    try {
        const { data } = await axios.post('/api/blog/comments', { blogId: id })
        if (data.success) {
            setComments(data.comments)
        } else {
            toast.error(data.message);
        }
    } catch (error) {
        toast.error(error.message);
    }
}

    

    const addComment = async (e) => {
    e.preventDefault();
    try {
        const { data } = await axios.post('/api/blog/add-comment', { blog: id, name, content });
        
        if (data.success) {
            toast.success(data.message);
            setName('');
            setContent('');
        } else {
            toast.error(data.message);
        }
    } catch (error) {
        toast.error(error.message);
    }
}

    useEffect(() => {
        fetchBlogData();
        fetchComments();
    }, [])

return data ? (
    <div className='relative min-h-screen bg-white'>
        {/* Dynamic Abstract Decorative Background */}
        <img src={assets.gradientBackground} alt="" className='absolute -top-50 left-0 right-0 -z-1 opacity-40 pointer-events-none mix-blend-multiply' />
        
        <Navbar />
        
        {/* Editorial Blog Header */}
        <div className='text-center mt-20 px-4'>
            <p className='text-sky-600 py-2 font-semibold text-xs sm:text-sm tracking-wider uppercase'>
                Published on {moment(data.createdAt).format('MMMM Do YYYY')}
            </p>
            <h1 className='text-3xl sm:text-6xl font-extrabold max-w-4xl mx-auto text-slate-800 tracking-tight leading-tight sm:leading-[1.15]'>
                {data.title}
            </h1>
            <h2 className='my-4 max-w-2xl text-slate-500 mx-auto text-base sm:text-lg font-normal leading-relaxed line-clamp-2'>
                {data.subTitle}
            </h2>
            
            {/* Author Badge */}
            <div className='inline-flex items-center gap-2 py-1.5 px-4 rounded-full mb-8 border text-xs font-semibold border-sky-400/20 bg-sky-500/10 text-sky-600 tracking-wide uppercase'>
                <img src={assets.user_icon} alt="" className='w-4 h-4 opacity-80' />
                <span>Tyler Durden</span>
            </div>
        </div>

        {/* Core Main Content Body */}
        <div className='mx-5 max-w-4xl md:mx-auto my-10 mt-4'>
            {/* Featured Blog Image Display */}
            <div className='rounded-3xl overflow-hidden shadow-xl shadow-sky-500/5 aspect-video mb-10 border border-slate-100 bg-slate-50'>
                <img src={assets[data.image] || data.image} alt={data.title} className='w-full h-full object-cover' />
            </div>
            
            {/* Rich-Text Article Body */}
            <div 
                className='rich-text max-w-3xl mx-auto text-slate-700 leading-custom-relaxed text-base sm:text-lg prose prose-slate prose-sky' 
                dangerouslySetInnerHTML={{ __html: data.description }}
            />

            <hr className='border-slate-100 my-16 max-w-3xl mx-auto' />

            {/* Premium Comments Display List Section */}
            <div className='mb-16 max-w-3xl mx-auto'>
                <p className='text-xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
                    Comments 
                    <span className='text-sm font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full'>
                        {comments.length}
                    </span>
                </p>
                
                <div className='flex flex-col gap-4'>
                    {comments.map((item, index) => (
                        <div key={index} className='relative bg-slate-50/50 border border-slate-100 max-w-2xl p-5 rounded-2xl text-slate-600 shadow-sm transition-all hover:bg-slate-50'>
                            <div className='flex items-center gap-3 mb-2.5'>
                                <div className='w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center border border-sky-200/50'>
                                    <img src={assets.user_icon} alt="" className='w-4 h-4 opacity-70' />
                                </div>
                                <p className='font-bold text-slate-800 text-sm'>{item.name}</p>
                            </div>
                            <p className='text-sm text-slate-600 leading-relaxed max-w-xl ml-10 pr-20'>{item.content}</p>
                            <div className='absolute right-5 bottom-5 text-xs font-medium text-slate-400 tracking-tight'>
                                {moment(item.createdAt).fromNow()}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interactive Comment Input Submission Form */}
            <div className='max-w-3xl mx-auto bg-slate-50/40 border border-slate-100 rounded-3xl p-6 sm:p-8 mb-20 shadow-sm'>
                <p className='text-lg font-bold text-slate-800 mb-4'>Join the conversation</p>
                <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-2xl'>
                    <input 
                        onChange={(e) => setName(e.target.value)} 
                        value={name} 
                        type="text" 
                        placeholder='Your name' 
                        required 
                        className='w-full sm:max-w-md p-3 border border-slate-200 bg-white rounded-xl outline-none text-sm text-slate-700 placeholder-slate-400 focus:border-sky-400 transition-all shadow-sm' 
                    />
                    <textarea 
                        onChange={(e) => setContent(e.target.value)} 
                        value={content} 
                        placeholder='Share your thoughts on this article...' 
                        className='w-full p-3 border border-slate-200 bg-white rounded-xl outline-none h-36 text-sm text-slate-700 placeholder-slate-400 focus:border-sky-400 transition-all shadow-sm resize-none' 
                        required
                    />
                    <button 
                        type="submit" 
                        className='bg-gradient-to-r from-sky-500 to-blue-500 text-white font-semibold p-3 px-8 rounded-xl hover:from-sky-600 hover:to-blue-600 transition-all active:scale-95 cursor-pointer text-sm shadow-sm'
                    >
                        Submit Comment
                    </button>
                </form>
            </div>

            {/* Social Media Content Sharing Section */}
            <div className='my-20 max-w-3xl mx-auto text-center sm:text-left border-t border-slate-100 pt-10'>
                <p className='text-sm font-bold text-slate-400 uppercase tracking-wider mb-4'>Share this masterwork</p>
                <div className='flex justify-center sm:justify-start items-center gap-4'>
                    <img src={assets.facebook_icon} className='w-10 h-10 hover:scale-110 hover:shadow-lg hover:shadow-sky-500/20 transition-all duration-300 cursor-pointer rounded-full opacity-80 hover:opacity-100' alt="Facebook" />
                    <img src={assets.twitter_icon} className='w-10 h-10 hover:scale-110 hover:shadow-lg hover:shadow-sky-500/20 transition-all duration-300 cursor-pointer rounded-full opacity-80 hover:opacity-100' alt="Twitter" />
                    <img src={assets.googleplus_icon} className='w-10 h-10 hover:scale-110 hover:shadow-lg hover:shadow-sky-500/20 transition-all duration-300 cursor-pointer rounded-full opacity-80 hover:opacity-100' alt="Google Plus" />
                </div>
            </div>
        </div>

        <Footer />
    </div>
) : <Loader />
}

export default Blog