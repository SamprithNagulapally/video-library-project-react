import { Link } from "react-router-dom"

export function VideoLibraryHome() {
    return (
        <div style={{ height: '100vh' }} className="d-flex justify-content-center align-items-center">

            <div>
                <div>
                    <Link to="/user-login" className='btn btn-warning'>UserLogin</Link>
                    <Link to="/admin-login" className="btn btn-dark mx-2">Admin Login</Link>
                </div>
                  <div className="text-center mt-3">
                    <Link to="/user-register">New User?</Link>
                  </div>
            </div>

        </div>
    )
}