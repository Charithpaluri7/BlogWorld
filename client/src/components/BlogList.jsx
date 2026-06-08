import React, { useState } from 'react'
import { blog_data, blogCategories } from '../assets/assets'
import { motion } from 'framer-motion'
import BlogCard from './BlogCard'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const BlogList = () => {

    const [menu, setMenu] = useState("All")
    const { blogs, input } = useAppContext();
    
    const filteredBlogs = () => {
        if (input === '') {
            return blogs;
        }
        return blogs.filter((blog) => 
            blog.title.toLowerCase().includes(input.toLowerCase()) || 
            blog.category.toLowerCase().includes(input.toLowerCase())
        );
    }

    return (
        <div>
            {/* Premium Category Filter Menu */}
            <div className='flex justify-center flex-wrap gap-3 sm:gap-6 my-12 px-4'>
                {blogCategories.map((item) => (
                    <div key={item} className='relative'>
                        <button 
                            onClick={() => setMenu(item)} 
                            className={`relative px-5 py-2 text-sm font-semibold tracking-wide rounded-full transition-colors duration-300 cursor-pointer ${
                                menu === item 
                                    ? 'text-white' 
                                    : 'text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            {/* Text Layer (needs higher z-index to sit perfectly on top of motion capsule) */}
                            <span className="relative z-10">{item}</span>
                            
                            {/* Animated Background Pill - Styled to match our sky-blue theme */}
                            {menu === item && (
                                <motion.div 
                                    layoutId='activeCategoryPill'
                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    className='absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full shadow-md shadow-sky-500/15'
                                />
                            )}
                        </button>
                    </div>
                ))}
            </div>

            {/* Responsive Article Grid Layout */}
            <div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-24'>
                    {filteredBlogs()
                    .filter((blog) => menu === "All" ? true : blog.category === menu)
                     .map((blog) => (
                    <BlogCard key={blog._id} blog={blog} />
                 ))
            }
</div>
            </div>
        </div>
    )
}

export default BlogList