// import React, { useEffect } from "react";
// import Banner from "../../Components/Banner.jsx/Banner";
// import Trendingblogs from "../../Components/Trendingblogs/Trendingblogs";
// import blogs from "../../Utils/MockData"
// import "./Categoryblogs.css"
// import React,{ useParams,useState } from "react-router-dom";

// import { useState } from "react";

// const Categoryblogs = () => {
//   const {category}=useParams()
//   const [currentCategory,setCategory]=useState("Programming") 
//   useEffect(()=>{
//     if(category){
//       setCategory(category)
//     }
//   })
//   return (
//     <div>
//       <Banner />
//       {/* <div className="my-2">
//         <h1>Read Blogs</h1>
//         <div className="d-flex justify-content-between">
//           <div className="card" style={{ width: "18rem" }}>
//             <img
//               src="/media/programming.jpg"
//               className="card-img-top"
//               alt="..."
//             />
//             <div className="card-body">
//               <h5 className="card-title">Programming</h5>
//             </div>
//           </div>
//           <div className="card" style={{ width: "18rem" }}>
//             <img src="/media/cooking.jpg" className="card-img-top" alt="..." />
//             <div className="card-body">
//               <h5 className="card-title">cooking</h5>
//             </div>
//           </div>
//           <div className="card" style={{ width: "18rem" }}>
//             <img src="/media/Fitness.jpg" className="card-img-top" alt="..." />
//             <div className="card-body">
//               <h5 className="card-title">Fitness</h5>
//             </div>
//           </div>
//         </div>
//       </div> */}

//       <div className="trending-blogs-section">
//         <h1>{currentCategory}</h1>
//         <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 column-gap-1">
//           {
//             blogs.map(blog=>blog.category==currentCategory &&
//               <Trendingblogs blog={blog}/>
//             )
//           }
//           {/* <Trendingblogs />
//           <Trendingblogs />
//           <Trendingblogs />
//           <Trendingblogs />
//           <Trendingblogs /> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Categoryblogs;



import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Banner from "../../Components/Banner.jsx/Banner";
import Trendingblogs from "../../Components/Trendingblogs/Trendingblogs";
import blogs from "../../Utils/MockData";
import "./Categoryblogs.css";

const Categoryblogs = () => {
  const { category } = useParams();
  const [currentCategory, setCategory] = useState(category || "Programming");

  useEffect(() => {
    if (category) {
      setCategory(category);
    }
  }, [category]);

  return (
    <div>
      <Banner />

      <div className="trending-blogs-section">
        <h1>{currentCategory}</h1>
        <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 column-gap-1">
          {blogs
            .filter((blog) => blog.category === currentCategory)
            .map((blog) => (
              <Trendingblogs key={blog.id} blog={blog} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Categoryblogs;
