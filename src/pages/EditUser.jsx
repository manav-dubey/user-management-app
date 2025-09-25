import React from 'react'
import UserForm from '../components/UserForm'
import { useParams } from 'react-router-dom'

const EditUser = () => {
    const {id} = useParams();  //fetching id from url
  return (
   <section className='min-h-screen  px-6'>
    <div className='flex justify-center items-center mt-20 '>
         <UserForm userId={id}/>   {/* Calling UserForm Component and passing id as prop */}
    </div>
    </section>
  )
}

export default EditUser