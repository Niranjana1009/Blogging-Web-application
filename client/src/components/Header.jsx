import React, {useRef} from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Header = () => {

  const {setInput, input} = useAppContext();
  const inputRef = useRef();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setInput(inputRef.current.value);
  }

  const onClear = () => {
    setInput("");
    inputRef.current.value = "";
  }

  return (
    <div className='mx-8 top-0 sm:mx-16 xl:mx-24 relative'>
        <div className='text-center mt-2 mb-8'>
            <div className='inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-sm'>
                <p>New: AI feature integrated</p>
                <img src= {assets.star_icon} className='w-2.5' alt=""/>
            </div>

            <h1 className='text-3xl sm:text-6xl font-semibold sm:leading-16 text-gray-700'>Got thoughts?<br/>Let’s make ’em loud.</h1>
            <p className='my-6 sm:my-8 max-w-2xl m-auto max-sm:text-xs'>Welcome to ThinkOutLoud — where blogging isn’t boring, and your inner monologue finally gets the spotlight. Whether you're spilling stories, sharing shower thoughts, or dropping deep dives on the daily, this is your stage. Bold opinions, weird ideas, late-night rants — we want it all. So grab your keyboard, ditch the filter, and blog like no one's watching (but everyone's reading).</p>
            <form onSubmit = {onSubmitHandler} className='flex justify-between max-w-lg max-sm:scale-75 mx-auto border border-gray-300 rounded overflow-hidden bg-white'>
                <input ref={inputRef} type="text" placeholder='Search for blogs' required className='w-full outline-none pl-4'/>
                <button type='submit' className='m-1.5 px-8 py-2 bg-primary text-white rounded hover:scale-105 transition-all cursor-pointer'>Search</button>
            </form>  
        </div>
        <div className='text-center'>
         {input && <button onClick={onClear} className='border font-light text-xs py-1 px-3 rounded-sm shadow-custom-sm cursor-pointer'>Clear Search</button>}
        </div>
        <img src={assets.gradientBackground} alt="" className='absolute -top-[50px] z-[-1] opacity-50'/>


      
    </div>
  )
}

export default Header
