import React from 'react'
import "./Navbar.css"
const Navbar = () => {
  return (
    <div>
                 <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Our Blogs</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav gap-3">
                            <li className="nav-item">
                                {/* <Link to={'/'}>Home</Link> */}
                                <a className='nav-link Actve' aria-current="page"> Home</a>
                            </li>
                            {/* <li className="nav-item">
                                <Link to={'/Login'}>Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/Registration'}>Register</Link>
                            </li> */}
                        </ul>
                    </div>
                </div>
            </nav>
    </div>
  )
}

export default Navbar
