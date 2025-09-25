import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate = useNavigate();
    return (
        <nav className='flex bg-cyan-300 py-1  justify-between px-3 xl:px-32 justify-center items-center'>
            <div className='text-center'>
            <h1 onClick={() => {navigate("/")}} className='text-sm md:text-3xl font-bold font-mono cursor-pointer hover:scale-105'>{`<User Management App/>`}</h1>
            </div>

            <div className='flex justify-between space-x-2 ml-6'>
                <Link to={"/"} className='border px-3 py-3 my-3 lg:py-3 lg:px-6 rounded-lg text-black text-sm sm:text-md lg:text-2xl font-semibold hover:text-cyan-800 hover:bg-cyan-500'>Home</Link>
                <Link to={"/create"} className='border px-3 py-3 my-3 lg:py-3 lg:px-6 rounded-lg text-black text-sm sm:text-md lg:text-2xl font-semibold hover:text-cyan-800  hover:bg-cyan-500'>Create User</Link>
            </div>


        </nav>
    )
}

export default Navbar