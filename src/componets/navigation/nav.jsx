import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import styles from './nav.module.css'
import { getCurrentUser, logoutUser } from '../../services/userServices/userService'

function Nav() {
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser())
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setCurrentUser(getCurrentUser())
  }, [location])

  const handleSignOut = () => {
    const result = logoutUser()
    if (result?.success) {
      setCurrentUser(null)
      navigate('/login')
    }
  }

  return (
    <nav className={`navbar navbar-expand-lg navbar-light bg-light ${styles.navbar}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">MyStore</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/cart">Cart</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>
          </ul>
          <ul className="navbar-nav ms-auto">
            {!currentUser && (
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            )}
            {currentUser && (
              <li className="nav-item">
                <Link className="nav-link" to="/profile">Profile</Link>
              </li>
            )}
            {currentUser && (
              <li className="nav-item">
                <button type="button" className="btn btn-link nav-link" onClick={handleSignOut}>
                  Sign out
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Nav
