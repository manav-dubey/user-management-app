import React from "react";
import { Link } from "react-router-dom";
import userManagementLogo from '../assets/images/userManagementLogo.png'
import Footer from "../components/Footer";


const Home = () => {
  return (    
      <section className="bg-[#c1e9e9] min-h-screen px-[12vw] ">
        <div className="mx-auto px-6  py-4 md:py-12 flex flex-col-reverse  sm:flex-row items-center justify-between">
          
          {/* HomePage Main Text Section */}
          <div className="sm:w-1/2 ">
            <h1 className="font-heading font-semibold text-4xl sm:text-5xl leading-tight mb-6">
              Manage Users from here.
            </h1>
            <p className="text-lg text-gray-700 mb-8 ">
              Your one stop solution for managing Users. Create, Fetch, Update and Delete Users seamlessly using this application. 

            </p>
            <Link to="/users">
              <button className="bg-[#d1fafa] border text-black font-semibold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105">
                Get Users
              </button>
            </Link>
          </div>

          {/* HomePage Main Image Section */}
          <div className="sm:w-1/2 mb-6">
            <img
              src={userManagementLogo}
              alt="Management Logo"
              className="w-full  mx-auto  overflow-hidden pointer-events-none"   
            />
          </div>
        </div>
    </section>   



  );
};

export default Home;
