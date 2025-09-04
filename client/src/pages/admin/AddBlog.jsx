import React, { useState } from 'react'
import { assets, blogCategories } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext';
import { toast } from 'react-hot-toast';   

const AddBlog = () => {
  const { axios } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState(null);   
  const [title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [description, setDescription] = useState('');  
  const [category, setCategory] = useState('Startup');
  const [isPublished, setIsPublished] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setIsAdding(true);

      const blog = { title, subTitle, description, category, isPublished };

      const formData = new FormData();
      formData.append('image', image);
      formData.append('blog', JSON.stringify(blog));

      const { data } = await axios.post('/api/blog/add', formData);

      if (data.success) {
        toast.success(data.message);
        // Reset form
        setImage(null);
        setTitle('');
        setSubTitle('');
        setDescription('');  
        setCategory('Startup');
        setIsPublished(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAdding(false);
    }
  };

  const generateContent = async () => {
    if(!title) return toast.error('Please enter a title first');
    try{
      setLoading(true);
      const { data } = await axios.post('/api/blog/generate', { prompt : title });
      if(data.success) {
        setDescription(data.content);
      }else{
        toast.error(data.message);
      }
    }catch(error){
      toast.error(error.message);
    }finally{
      setLoading(false);
    }
    
  };

  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-purple-50/50 text-gray-600 h-full overflow-scroll'>
      <div className='bg-white w-full max-w-3xl p- md:p-10 sm:m-10 shadow rounded'> 
        <p>Upload thumbnail</p>
        <label htmlFor="image">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt=""
            className='mt-2 h-16 rounded cursor-pointer'
          />
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id='image'
            hidden
            required
          />
        </label>

        <p className='mt-4'>Blog Title</p>
        <input
          type="text"
          placeholder='Type here'
          required
          className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={e => setTitle(e.target.value)}
          value={title}
        />

        <p className='mt-4'>Subtitle</p>
        <input
          type="text"
          placeholder='Type here'
          required
          className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={e => setSubTitle(e.target.value)}
          value={subTitle}
        />

        <p className='mt-4'>Blog Description</p>
<div className='max-w-lg relative'>
  {loading && (
    <div className='absolute inset-0 flex items-center justify-center bg-black/10'>
      <div className='w-8 h-8 rounded-full border-2 border-t-white animate-spin'></div>
    </div>
  )}

  <button
    disabled={loading}
    type='button'
    onClick={generateContent}
    className='absolute bottom-3 right-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer'
  >
    Generate content with AI
  </button>

  <textarea
    placeholder="Type your content"
    required
    className='max-w-lg h-72 pb-16 sm:pb-10 pt-2 w-full border rounded'
    value={description}
    onChange={e => setDescription(e.target.value)}
  />
</div>


        <p className='mt-4'>Blog Category</p>
        <select
          onChange={e => setCategory(e.target.value)}
          value={category}  
          name="category"
          className="mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded"
        >
          <option value="">Select Category</option>
          {blogCategories.map((item, index) => (
            <option key={index} value={item}>{item}</option>
          ))}
        </select>

        <div className='flex gap-2 mt-4'>
          <p>Publish Now</p>
          <input
            type="checkbox"
            checked={isPublished}
            className='scale-125 cursor-pointer'
            onChange={e => setIsPublished(e.target.checked)}
          />
        </div>

        <button
          disabled={isAdding}
          type="submit"
          className="mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm"
        >
          {isAdding ? 'Adding...' : 'Add Blog'}
        </button>
      </div>
    </form>
  );
};

export default AddBlog;
