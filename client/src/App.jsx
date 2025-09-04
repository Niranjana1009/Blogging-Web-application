import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Layout from './pages/admin/Layout'
import Dashboard from './pages/admin/Dashboard'
import AddBlog from './pages/admin/AddBlog'
import Comments from './pages/admin/Comments'
import ListBlog from './pages/admin/ListBlog'
import Login from './components/admin/Login'
import {Toaster} from 'react-hot-toast'
import { useAppContext } from './context/AppContext.jsx'

const App = () => {

  const { token } = useAppContext();

  return (
    <div>
      <Toaster />
    <Routes>
  <Route path='/' element={<Home />} />
  <Route path='/blog/:id' element={<Blog />} />
  <Route path='/admin' element={token ? <Layout /> : <Login />}>
  <Route index element={<Dashboard />} />
  <Route path='addBlog' element={<AddBlog />} />
  <Route path='listblog' element={<ListBlog />} />
  <Route path='comments' element={<Comments />} />
  </Route>
</Routes>
</div>
)
}
export default App;