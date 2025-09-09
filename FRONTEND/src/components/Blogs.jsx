import React, { useEffect, useState } from 'react';
import axios from "axios"

const Blogs = () => {
    const [blogs,setBlogs]=useState([])
    const fetchData= async ()=>{
             const response = await axios.get("http://localhost:8080/api/blogs");
            setBlogs(response.data.blogs)
            }
 useEffect(()=>{
    fetchData()
})
  return (
    <div>
       <div className='w-1/2 mx-auto'> 
        <h1 className='text-2xl text-center underline'>LISTE DES BLOGS</h1>
        <ul className='mt-4'>
            {blogs.map((blogs,index)=>{
                return(
                    <li key={index} className='w-full bg-blue-500 p-3 rounded-lg text-white my-2 '>
                        <h1 className='text-xl font-bold underline bg-yellow-500 rounded-lg p-2'>{blogs.Titre}</h1>
                        <p>{blogs.Desc}</p>
                    </li>
                )
            })}
        </ul>
       </div>
    </div>
  );
}

export default Blogs;
