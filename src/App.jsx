import { useState } from 'react'
import './App.css'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CreateUser from './pages/CreateUser'
import EditUser from './pages/EditUser'
import UserListPage from './pages/UserListPage'
import { ToastContainer } from 'react-toastify'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/create' element={<CreateUser />} />
          <Route path='/edit/:id' element={<EditUser />} />  {/*Using :id as placeholder */}
          <Route path='/users' element={<UserListPage />} />
        </Routes>

        <Footer />
      </BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
        theme='dark'
      />
    </>
  )
}

export default App
