import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, getUserById, logoutUser } from '../../../services/userServices/userService'

function Profile() {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState({ type: 'loading', message: 'Loading profile...' })
  const navigate = useNavigate()

  useEffect(() => {
    let isActive = true

    const loadUser = async () => {
      const current = getCurrentUser()
      if (!current?.id) {
        if (isActive) {
          setStatus({ type: 'error', message: 'Please log in to view your profile.' })
        }
        return
      }

      const freshUser = await getUserById(current.id)
      if (!isActive) return

      if (freshUser) {
        setUser(freshUser)
        setStatus({ type: 'ready', message: '' })
      } else {
        setStatus({ type: 'error', message: 'Unable to load user details.' })
      }
    }

    loadUser()
    return () => {
      isActive = false
    }
  }, [])

  const handleSignOut = () => {
    const result = logoutUser()
    if (result?.success) {
      setUser(null)
      setStatus({ type: 'error', message: 'You have been signed out.' })
      navigate('/login')
    } else {
      setStatus({ type: 'error', message: result?.message || 'Unable to sign out.' })
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <h2 className="mb-0">User Profile</h2>
                <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleSignOut}>
                  Sign out
                </button>
              </div>

              {status.type === 'loading' && (
                <div className="alert alert-info" role="alert">
                  {status.message}
                </div>
              )}

              {status.type === 'error' && (
                <div className="alert alert-danger" role="alert">
                  {status.message}
                </div>
              )}

              {user && (
                <div className="row g-4">
                  <div className="col-12 col-md-6">
                    <h5 className="mb-2">Basic Info</h5>
                    <p className="mb-1"><strong>Name:</strong> {user?.name?.firstname} {user?.name?.lastname}</p>
                    <p className="mb-1"><strong>Username:</strong> {user?.username}</p>
                    <p className="mb-1"><strong>Email:</strong> {user?.email}</p>
                    <p className="mb-1"><strong>Phone:</strong> {user?.phone}</p>
                    <p className="mb-1"><strong>User ID:</strong> {user?.id}</p>
                  </div>

                  <div className="col-12 col-md-6">
                    <h5 className="mb-2">Address</h5>
                    <p className="mb-1"><strong>Street:</strong> {user?.address?.number} {user?.address?.street}</p>
                    <p className="mb-1"><strong>City:</strong> {user?.address?.city}</p>
                    <p className="mb-1"><strong>Zipcode:</strong> {user?.address?.zipcode}</p>
                    <p className="mb-1"><strong>Geo:</strong> {user?.address?.geolocation?.lat}, {user?.address?.geolocation?.long}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
