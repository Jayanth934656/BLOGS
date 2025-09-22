import React from 'react'
import "./Banner.css"
const Banner = () => {
  return (
    <div className='banner-div'>
        <div className='overlay'>
            <h1 id='banner-title'>Welcome to our Blogs Website</h1>
        </div>
      <img src="/media/Banner.jpg" alt="" width={"100%"} height={"650px"} style={{objectFit:"cover"}}/>
    </div>
  )
}

export default Banner
