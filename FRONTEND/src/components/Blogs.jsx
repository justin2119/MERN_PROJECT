import React, { useEffect, useState } from 'react';
import axios from "axios"
import Title from './Title';
import BlogsItem from './BlogsItem';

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
    <>
        <Title/>
        <BlogsItem/>
    </>
  );
}

export default Blogs;
