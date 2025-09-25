import React from 'react'
import UserForm from '../components/UserForm'

const CreateUser = () => {
  return (
    <section className='min-h-screen px-6'>
        <div className='flex justify-center items-center mt-20 '>
        <UserForm />    {/*calling UserForm component without any prop */}
        </div>
    </section>
  )
}

export default CreateUser