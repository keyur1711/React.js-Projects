import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function HeroSection() {
    const [query, setQuery] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query))
        navigate('/browse')
    }
    return (
        <div className='text-center'>
            <div className='flex flex-col gap-5 my-10'>
                <span className='mx-auto px-4 -y-2 rounded-full bg-gray-100 text-[#F83002] font-medium'>No. 1 Job Hunt Website</span>
                <motion.h1
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className='text-5xl font-bold '>Search, Apply & <br /> Get Your <span className='text-[#6A38C2]'>Dream Job</span></motion.h1>
                <motion.p initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.7 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima sunt voluptas consequatur voluptatum minus.</motion.p>
                <div className='flex w-[40%] shadow-lg border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto'>
                    <input type="text" placeholder='Find Your Dream Jobs...' onChange={(e) => setQuery(e.target.value)} className='outline-none border-none w-full' />
                    <Button className="rounded-r-full bg-[#6A38C2]" onClick={searchJobHandler}>
                        <Search className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default HeroSection
