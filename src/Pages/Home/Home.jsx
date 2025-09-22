import React from "react";
import Banner from "../../Components/Banner.jsx/Banner";
import Trendingblogs from "../../Components/Trendingblogs/Trendingblogs";
import blogs from "../../Utils/MockData";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <Banner />
      <div className="my-2">
        <h1>Read Blogs</h1>
        <div className="d-flex justify-content-between">
          <Link to={"/Blogs/Programming"}>
            <div className="card" style={{ width: "18rem" }}>
              <img
                src="/media/programming.jpg"
                className="card-img-top"
                alt="..."
              />

              <div className="card-body">
                <h5 className="card-title">Programming</h5>
              </div>
            </div>
          </Link>
          <Link to={"/Blogs/cooking"}>
            <div className="card" style={{ width: "18rem" }}>
              <img
                src="/media/cooking.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">cooking</h5>
              </div>
            </div>
          </Link>
          <Link to={"/blogs/Fitness"}>
            <div className="card" style={{ width: "18rem" }}>
              <img
                src="/media/Fitness.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Fitness</h5>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="trending-blogs-section">
        <h1>Tending Blogs</h1>
        <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-2 column-gap-1">
          {blogs.map((blog) => (
            <Trendingblogs blog={blog} />
          ))}
          {/* <Trendingblogs />
          <Trendingblogs />
          <Trendingblogs />
          <Trendingblogs />
          <Trendingblogs /> */}
        </div>
      </div>
    </div>
  );
};

export default Home;
