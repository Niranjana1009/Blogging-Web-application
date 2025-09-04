import React from 'react'
import {useParams} from 'react-router-dom'
import { blog_data } from '../assets/assets'
import Navbar from '../components/Navbar'
import { assets , comments_data} from '../assets/assets'
import { useEffect, useState } from 'react'
import Moment from 'moment'
import Footer from '../components/Footer'
import Loaded from '../components/Loaded'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Blog = () => {
  const {id} = useParams()

  const {axios} = useAppContext();

  const [data,setData] = useState(null)
  const[comments,setComments] = useState([])
  const [name,setName] = useState('');
  const [content,setContent] = useState('');

  const fetchBlogData = async () => {
    try{
      const {data} = await axios.get(`/api/blog/${id}`);
      data.success ? setData(data.blog): toast.error(data.message);
    }catch(error) {
      toast.error(error.message);
    }
  }
  const fetchComments = async () => {
    try{
      const {data} = await axios.post('/api/blog/comments', {blogId: id});
      data.success ? setComments(data.comments): toast.error(data.message);
    }catch(error) {
      toast.error(error.message);
    }
  }

  const addComment = async(e) => {
    e.preventDefault();
    try{
      const {data} = await axios.post('/api/blog/add-comment', {blog: id, name, content});
      if(data.success){
        toast.success(data.message)
        setName('')
        setContent('')
      }else{
        toast.error(data.message);
      }
    }catch(error) {
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchBlogData()
    fetchComments()
  }, [])


  return data?(
    <div className='relative'>
      <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-50'/>

      <Navbar />
      <div className='text-center mt-20 text-gray-600'> 
        <p className='text-primary py-4 font-medium'>Published on {Moment(data.createdAt).format('Do MMMM YYYY')}</p>
        <h1 className='text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800'>{data.title}</h1>
        <h2 className='my-5 max-w-lg truncate mx-auto'>{data.subTitle}</h2>
        <p className='inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary'>Niranjana Devi</p>
      </div>

      <div className='mx-5 max-w-5xl md:mx-auto my-10 mt-6'>
        <img src={data.image} alt="" className='w-full h-96 object-cover rounded-lg mb-6' />
        <div className='custom-css max-w-3xl mx-auto' dangerouslySetInnerHTML={{__html: data.description}}></div>
        
        <div className='mt-14 mb-10 max-w-3xl mx-auto'>
          <p className='font-semibold mb-4'>Comments ({comments.length})</p>

          <div className='flex flex-col gap-4'>
            {comments.map((comment, index) => (
              <div key={index} className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600'>
                <div className='flex items-center gap-2 mb-2'>
                  <img src={assets.user_icon} alt="" className='w-6'/>
                  <p className='font-medium'>{comment.name}</p>
                </div> 
                <div className='absolute right-4 bottom-3 flex items-center gap-2 text-xs'>{Moment(comment.createdAt).fromNow()}</div>
                <p className='text-sm max-w-md ml-8'>{comment.content}</p>
               
              </div>
            ))}

          </div>
        </div>

        <div className='max-w-3xl mx-auto'>
          <p className='font-semibold mb-4'>Leave a Comment</p>
          <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-lg'>
            <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder='Your Name' required className='w-full border border-gray-300 rounded p-2 outline-none'/>
            <textarea onChange={(e)=>setContent(e.target.value)} value={content} placeholder='Your Comment' required className='w-full border border-gray-300 rounded p-2 outline-none h-32 resize-none'></textarea>
            <button type='submit' className='px-6 py-2 bg-primary text-white rounded hover:bg-primary/80 transition-all'>Submit Comment</button>
          </form>
        </div>

        <div className='max-w-3xl mx-auto my-24'>
          <p className='font-semibold my-4'>Share this on social media</p>
          <div className='flex'>
            <img src={assets.facebook_icon}  width={50} className='cursor-pointer mx-2' />
            <img src={assets.twitter_icon}  width={50} className='cursor-pointer mx-2' />
            <img src={assets.googleplus_icon} width={50} className=' cursor-pointer mx-2' />
          </div>
        </div>
      </div>
            <Footer/>
    </div>
  ) : <Loaded/>
}

export default Blog
