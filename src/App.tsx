
import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { VideoLibraryHome } from './components/video-library-home'
import { UserRegister } from './components/user-register'
import { UserLogin } from './components/user-login'
import { Link } from 'react-router-dom'
import { UserLoginError } from './components/user-error'
import { UserDashBoard } from './components/user-dashboard'
import { AdminLogin } from './components/admin-login'
import { AdminDashboard } from './components/admin-dashboard'
import { AddVideo } from './components/add-video'
import { EditVideo } from './components/edit-video'
import { DeleteVideo } from './components/delete-video'


function App() {


  return (
    <div className='container-fluid'>
      <BrowserRouter>
        <header className='bg-dark text-white p-4 m-2'>
          <h1 className='text-center'><Link to='/' className='btn btn-dark fs-5'>Video Library</Link> </h1>
        </header>
        <section>
          <Routes>
              <Route path='/' element={<VideoLibraryHome />} />
              <Route path='user-register' element={<UserRegister/>} />
              <Route path='user-login' element={<UserLogin/>} />
              <Route path='user-dashboard' element={<UserDashBoard />} />
              <Route path='user-error' element={<UserLoginError/>} />
              <Route path='admin-login' element={<AdminLogin/>} />
              <Route  path='admin-dashboard' element={<AdminDashboard />} />
              <Route  path='add-video'  element={<AddVideo/>} />
              <Route path='edit-video/:id' element={<EditVideo/>} />
              <Route path='delete-video/:id' element={<DeleteVideo />} />

              
          </Routes>

        </section>
      </BrowserRouter>

    </div>
  )
}

export default App
