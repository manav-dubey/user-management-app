import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Spinner from './Spinner';
import { toast } from 'react-toastify';
import { GoArrowRight } from "react-icons/go";

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [error, setError] = useState(null);
    const [reload, setReload] = useState(false);
    const navigate = useNavigate();

    //used to fetch data from API initially and if error then whenever reload button changes rerender useEffect
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setError(null);
                setLoading(true);
                const res = await axios.get("https://jsonplaceholder.typicode.com/users");
                setUsers(res.data);
                setLoading(false);

            } catch (error) {
                setError("Failed to fetch Users from API.")
                setLoading(false);
            }
        }

        fetchUsers();
    }, [reload])

    //function to delete a user from id
    const deleteUser = (id) => {
        setDeleteLoading(true);
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(() => {
                setUsers(users.filter(user => user.id != id));
                setDeleteLoading(false);
                toast.success("User Deleted");
            })
            .catch(() => {
                toast.error("Delete failed");
                setDeleteLoading(false);
            })

    }



    if (loading) return <div className='min-h-screen'><Spinner /></div>  //while loading show spinner

    //if error show error to screen
    if (error) return (
        <div className='min-h-screen'>
            <p className='text-center text-2xl mt-16 text-red-600'>{error}</p>
            <button 
            className="bg-[#d1fafa] block mt-10 mx-auto border text-black font-semibold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105"
            onClick={()=>{setReload(prev => !prev)}}
            >
               Reload
            </button>
        </div>
    )

    return (
        <section className='px-6 py-1 min-h-screen bg-gray-100'>
            <h1 className='text-center text-3xl font-bold mt-10 '>All Listed Users</h1>
            <p className='sm:hidden flex justify-center items-center text-xs mt-2'> Scroll right to see actions &nbsp; {<GoArrowRight />} </p>

            {/* Show this spinner only when delete API is loading */}
            {deleteLoading && <Spinner />}

            <div className='lg:px-20 mt-8 overflow-x-auto mb-8'>
                <table className="min-w-full border border-gray-200 divide-y divide divide-gray-200">
                    <thead className='bg-gray-100'>
                        <tr >
                            <th className='p-3 bg-gray-300 text-xs sm:text-xl  font-bold'>Name</th><th className='p-3 bg-gray-300 text-xs sm:text-xl font-bold'>Email</th><th className='p-3 bg-gray-300 text-xs sm:text-xl font-bold'>Phone</th><th className='p-3 bg-gray-300 text-xs sm:text-xll font-bold'>Actions</th>
                        </tr>
                    </thead>
                    {
                        // if user list is empty show NO USER RECORD
                        (users.length != 0) ?
                            (<tbody className="divide-y-8 divide-gray-200 bg-white">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-200 text-center ">
                                        <td className=" border-r border-gray-300 px-1 py-1 md:px-4 md:py-4 text-xs sm:text-xl text-gray-700">{user.name}</td>
                                        <td className="border-r border-gray-300 px-1 py-1 md:px-4 md:py-4 text-xs sm:text-xl text-gray-700">{user.email}</td>
                                        <td className="border-r border-gray-300 px-1 py-1 md:px-4 md:py-4 text-xs sm:text-xl text-gray-700">{user.phone}</td>

                                        <td className='flex justify-center items-center px-1 py-1 sm:px-4 sm:py-4 space-x-1 sm:space-x-5 '>
                                            <button onClick={() => navigate(`/edit/${user.id}`)} className=" px-2 py-1 sm:px-4 sm:py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700">Edit</button>
                                            <button onClick={() => deleteUser(user.id)} className="px-2 py-1 sm:px-4 sm:py-2 bg-red-400 text-white text-sm rounded hover:bg-red-600">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>)
                            :
                            <p className='text-2xl text-center p-6'> No Users Found</p>
                    }
                </table>
            </div>
        </section>
    )
}

export default UserList