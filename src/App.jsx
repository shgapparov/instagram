import React, { useState } from 'react'
import ozim from './assets/ozim.jpg'
import { HiBadgeCheck } from 'react-icons/hi'
import { AiFillHome, AiOutlineMore } from 'react-icons/ai'
import { VscSend } from 'react-icons/vsc'
import { FaRegComment, FaSearch } from 'react-icons/fa'
import { RiVideoLine } from 'react-icons/ri'
import { BiRepost } from 'react-icons/bi'
import { BsSave } from 'react-icons/bs'
import reels from './assets/reels.mp4'

import { useRef } from 'react';

export default function App() {
  const [count, setCount] = useState(227)
  const [bosilgan, setBosilgan] = useState(false)
  const [follow, setfollow] = useState(false)
  const [repost, setRepost] = useState(false)
  const [qiymat, setQiymat] = useState(44)

  // videouchun

  const videoRef = useRef(null);
  const handleVideoClick = () => {
  const video = videoRef.current;
  if (video.paused) {
    video.play();
    video.muted = false; // Bosilganda ovoz ochiladi
  } else {
    video.pause();
  }
};

  function Obuna() {
    if (!follow) {
      setfollow(true)
    }
    else {
      setfollow(false)
    }

  }
  function Layk() {
    if (!bosilgan) {
      setCount(count + 1)
      setBosilgan(true)
    }
    else {
      setCount(count - 1)
      setBosilgan(false)
    }
  }
  function Rep() {
    if (!repost) {
      setQiymat(qiymat + 1)
      setRepost(true)
    }
    else {
      setQiymat(qiymat - 1)
      setRepost(false)
    }
  }
  return (
    <div className='flex justify-center items-center  w-full h-170   '>
      <div className='bg-black w-98 text-white relative h-170 rounded-2xl overflow-hidden'>
        {/* headeri */}
        <header className='w-full h-10  flex gap-17 px-5 py-3 text-2xl'>
          <h1>+</h1>
          <div className=' flex gap-4'>
            <a href="#">Reels</a>
            <a href="#">Friends</a>

          </div>
        </header>

        {/* ortasi */}
        <div className=' relative flex z-50 flex-col-reverse text-white'>
          <div className='flex  gap-x-2 items-center absolute top-124 w-70 h-13 px-2'>
            <div className='w-12 h-12  flex items-center border-[#1fd41f]   border-2 rounded-full'>
              <img src={ozim} alt="rasm" className='rounded-full w-full h-full' />
            </div>
            <a className='flex items-center' target="_blank" rel='noopener noreferrer' href="https://www.instagram.com/gapparoff_7">gapparoff_7<HiBadgeCheck /></a>
            <button onClick={Obuna} className='border-2 border-white rounded-xl p-1 mx-1 '>{follow ? "Following" : "Follow"}</button>
          </div>
          <div className=" absolute top-138 left-4"><h1>Bundanda yaxshilari hali oldinda ...</h1></div>

          <div className=' text-xl flex flex-col gap-5 z-50 absolute right-2 top-54 items-center w-10 h-90 '>
            <button className='gap-y-2 flex flex-col' onClick={Layk} className=' '><span className='text-2xl'>{bosilgan ? "🩷" : "🤍"}</span> <span className='text-xs font-bold'>{count}</span></button>
            <button className='gap-y-2 flex flex-col'><span className='text-2xl'><FaRegComment /></span> <span className='text-xs font-bold'>17</span></button>
            <button className='gap-y-2 flex flex-col' onClick={Rep}><span className='text-3xl'><BiRepost /></span>  <span className='text-xs font-bold'>{qiymat}</span></button>
            <button className='rotate-330 flex flex-col'><span><VscSend /></span> </button>
            <button><span><BsSave /></span> <span className='text-xs font-bold'>11</span></button>
            <button className='text-2xl'><span ><AiOutlineMore /></span></button>

          </div>
        </div>

        {/* rells video */}
        <div className='absolute top-11 left-0.5 flex justify-center items-center w-97 h-130'>
          <video
            ref={videoRef}
            autoPlay
            loop
          
            playsInline
            onClick={handleVideoClick}
            className='w-full h-full object-cover cursor-pointer'
          >
            <source src={reels} type='video/mp4' />
          </video>
        </div>

        {/* pasti */}
        <footer className=' absolute top-156 w-96 h-10 flex  text-2xl gap-10 items-center justify-center'>
          <a href="#"><AiFillHome /></a>
          <a className='' href="#"><RiVideoLine /> </a>
          <a className='rotate-330' href="#"><VscSend /></a>
          <a href="#"><FaSearch /> </a>
          <a href="#" className='w-7 h-7'><img src={ozim} alt="rasm" className='rounded-full w-full h-full' /></a>
        </footer>



      </div>

    </div>

  )
}
