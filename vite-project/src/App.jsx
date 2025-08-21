

import About from './About'
import {format} from 'date-fns'
import Footer from './Footer'
import Header from './Header'
import Home from './Home'
import Missing from './Missing'
import Nav from './Nav'
import NewPost from './NewPost'
import PostPage from './PostPage'
import { Route,Routes, useNavigate} from 'react-router-dom'
import { useEffect, useState } from 'react'
import EditPost from './EditPost'
function App() {
  const navigate=useNavigate()
  const [posts,setPosts]=useState([
    {id:1,title:'Post 1', datetime:'July 01, 2025 11:11:34 AM', body:'This is the first post Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'},
    {id:2,title:'Post 2', datetime:'August 01, 2025 11:11:34 AM', body:'This is the second post Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'},
    {id:3,title:'Post 3', datetime:'september 01, 2025 11:11:34 AM',body:'This is the third post Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'},
  ])
const [search,setSearch]=useState('')  
const [searchResults,setSearchResults]=useState([])
const [postTitle,setPostTitle]=useState('');
const [postBody,setPostBody]=useState('');
useEffect(()=>{
const filteredResults=posts.filter(post=> post.title.toLowerCase().includes(search.toLowerCase()) || post.body.toLowerCase().includes(search.toLowerCase()));
setSearchResults(filteredResults.reverse());
},[search,posts])
  const handleDelete=(id)=>{
const postsList=posts.filter(post=>post.id!==id);
setPosts(postsList);
navigate('/')
  }
const handleSubmit=(e)=>{
e.preventDefault();
const id=posts.length ? posts[posts.length-1].id+1:1;
const datetime=format(new Date (), 'MMMM dd, yyyy pp');
const newPost={id, title:postTitle, body:postBody, datetime};
const allPosts=[...posts,newPost];
setPosts(allPosts);
setPostTitle('');
setPostBody('');

navigate('/');
}
  return (
    <div className='App'>
    <Header title="React JS Blog"/>
      
      <Nav search={search}  setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home posts={searchResults}/>} />
        <Route path="post" element={<NewPost handleSubmit={handleSubmit}
          postTitle={postTitle} setPostTitle={setPostTitle}
          postBody={postBody} setPostBody={setPostBody}
        />} />
        <Route path='/edit/:id' element={<EditPost  
           
        />}/>
        <Route path="/post/:id" element={<PostPage posts={posts} handleDelete={handleDelete} />} />
        <Route path="/about" element={<About />} />
        <Route path="/*" element={<Missing />} />
      </Routes>
      <Footer/>
        </div>
  )
}

export default App
