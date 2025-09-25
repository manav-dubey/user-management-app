import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Spinner from './Spinner';
import { toast } from 'react-toastify';
import SmallSpinner from './SmallSpinner';

//this component is used to create and edit the user information
//when create page calls this component, no props are passed
//when edit page calls this component, {userId} props is passed

const UserForm = ({userId}) => {
    const navigate = useNavigate(); //used to navigate from one page to other
    const [isSending, setIsSending] = useState(false);  //used to create a small loading logo, when form data is send and API response is in wait
    const [user, setUser] = useState(  //dummy User data
        {
            name : "",
            email : "",
            phone : "",
        }
    );

    const [loading, setLoading] = useState(false);  //used to implement main Loading, till API gets response

    //used to fetch data from API initially
    useEffect(() => {
        if(userId) {
            setLoading(true);
            axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
                 .then((res) => {
                    setUser(res.data);
                    setLoading(false);
                 })
                 .catch(() => {
                    toast.error("Failed to load user data. Please try again")
                 } )
        }
    },[]);

    //change user Data live and change input value according to current entered value
    const handleChange = (e) => {
        setUser( { ...user, [e.target.name] : e.target.value  });       
    }

    //handle submit of the form
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSending(true);

        //make API call according to purpose if its UPDATE or CREATE request from user
        const makeApiCall = userId 
                        ? axios.put(`https://jsonplaceholder.typicode.com/users/${userId}`, user) 
                        : axios.post("https://jsonplaceholder.typicode.com/users", user);
        makeApiCall
        .then(res => {
          toast.success(`User ${userId ? "Updated" : "Created"} successfully! ✅`);

            userId ? navigate("/users") : navigate("/");  //if API response success, then redirect to respective page
        })
        .catch(() => {
            toast.error("Operation failed.")
            setIsSending(false);  
        })

    }

  if(loading) return <Spinner /> //if api call has made i.e. loading, show spinner loading logo

  return (
    <div className='w-full max-w-2xl gap-4 p-8 bg-cyan-100 drop-shadow-lg rounded-lg'>   
        <h1 className='text-3xl text-center font-semibold'>User Details</h1>
        <form onSubmit={handleSubmit} className='py-4 px-4 flex flex-col'>
        <label htmlFor="name" className='text-base'>Name : </label>
        <input  type="text" name='name' value={user.name} onChange={handleChange} placeholder='Name' required className='bg-gray-100 p-3 rounded-md'/>
        
        <label htmlFor="email" className='mt-6 text-base'>Email : </label>
        <input  type="email" name='email' value={user.email} onChange={handleChange} placeholder='Email' required className='bg-gray-100 p-3 rounded-md'/>
        
        <label htmlFor="phone" className='mt-6 text-base'>Phone : </label>
        <input  type="text" name='phone' value={user.phone} onChange={handleChange} placeholder='Phone' required className='bg-gray-100 p-3 rounded-md'/>
        
        <button type='submit' className='rounded-md text-xl w-1/2 my-6 mx-auto py-2 border bg-green-600 text-white font-semibold '>{userId ? "Update" : "Create" }</button>
        
        {isSending && <SmallSpinner />}
    </form>
    </div>
 
  )
}

export default UserForm