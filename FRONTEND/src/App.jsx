import React from 'react';
import Blogs from './components/Blogs';
import Title from './components/Title';
import BlogsItem from './components/BlogsItem';
import Input from './components/Input';

const App = () => {
  return (
    <div className=' mt-5'>
      <div className='w-1/2 mx-auto'>
        {/* <Blogs/> */}
        <Input/>
      </div>
    </div>
  );
}

export default App;
