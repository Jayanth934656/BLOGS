// import React from 'react'
// import "./Dedicated.css"
// import Banner from '../../Components/Banner.jsx/Banner'
// import { useState } from 'react'
// import blogs from "../../Utils/MockData"
// const Dedicated = () => {
//     const [blogId,setBlogId]=useState(1)
//     const [blog,setBlog]=useState("")
//     let blogTodDisplay=blogs.filter(blog=>blog.id==blogId)
//   return (
//     <div>
//       <Banner/>
//       <h1>{blogTodDisplay.title}</h1>
//       <h6>{blogTodDisplay.category}</h6>
//       <p>{blogTodDisplay.content}</p>
//     </div>
//   )
// }

// export default Dedicated

import React, { useState,useEffect } from 'react';
import "./Dedicated.css";
import Banner from '../../Components/Banner.jsx/Banner';
import blogs from "../../Utils/MockData";
import { useParams } from 'react-router-dom';

const Dedicated = () => {
  const [blogId, setBlogId] = useState(1);

  // Find the blog with matching ID
  let blogToDisplay = blogs.find((blog) => blog.id === blogId);
  const {id}=useParams();
  useEffect(()=>{
    if(id){
      setBlogId(id)
    }
  })

  return (
    <div>
      <Banner />
      {blogToDisplay ? (
        <>
          <h1>{blogToDisplay.title}</h1>
          <h6>{blogToDisplay.category}</h6>
          <p>{blogToDisplay.content}</p>
        </>
      ) : (
        <p>No blog found</p>
      )}
    </div>
  );
};

export default Dedicated;
