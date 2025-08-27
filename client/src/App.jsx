import React from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import About from "./pages/About"
import Blogs from "./pages/Blogs"
import Contact from "./pages/Contact"
import Creators from "./pages/Creators"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Detail from "./pages/Detail"
import { Toaster } from 'react-hot-toast';

const App = () => {
  const location = useLocation()
  const hideNavFooter = ["/login","/register","/dashboard"].includes(location.pathname)
  const token = localStorage.getItem("jwt")
  return (
    <div className='bg-gray-200'>
      {!hideNavFooter && <Navbar />}
      <Routes>
         <Route exact path="/" element={token? <Home />: <Navigate to={"/login"} />}/>
        <Route path='/about' element={token? <About />: <Navigate to={"/login"}/>} />
        <Route path='/blogs' element={token? <Blogs />: <Navigate to={"/login"}/>}/>
        <Route path='/contact' element={token? <Contact />: <Navigate to={"/login"}/>}/>
        <Route path='/creators' element={token? <Creators />: <Navigate to={"/login"}/>}/>
        <Route path='/dashboard' element={token? <Dashboard />: <Navigate to={"/login"}/>}/>
        <Route path='/detail' element={token? <Detail />: <Navigate to={"/login"}/>}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/register' element={<Register />}/>
      </Routes>
      <Toaster />
      {!hideNavFooter && <Footer />}
    </div>
  )
}

export default App