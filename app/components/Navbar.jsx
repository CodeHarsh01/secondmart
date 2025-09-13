'use client'
import Link from 'next/link'
import React, {useState,useEffect } from 'react'
import { FaSignInAlt } from 'react-icons/fa';
import { RiMenu3Fill } from "react-icons/ri";
import { account } from '../appwriteconfig';
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [Auth, setAuth] = useState(null)
  useEffect(() => {
    const user = async () => {
      try {
        const auth = await account.get();
        setAuth(auth)
      } catch (error) {
        console.log("No active session", error.message);
      }
    };
    user();
  }, []);
  async function handleLogout() {
   const res = await account.deleteSession('current')
   if(res){
     window.location.reload()
   } 
  }

  return (
    <div>
      <div className='bg-white px-4 sm:px-6 py-4 shadow-md flex justify-between items-center'>
        <Link href="/" className="block dark:hidden">
          <img src='/Logo.png' alt="logo" className="w-26 sm:w-32" />
        </Link>
        <Link href="/" className="hidden dark:block">
          <img src='/Logo1.png' alt="logo" className="w-26 sm:w-32" />
        </Link>
        
        <div className='hidden md:flex gap-4 items-center font-medium'>
          <Link href="/" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Home</Link>
          <Link href="/about" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>About</Link>
          <Link href="/shop" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Shop</Link>
          <Link href="/T&C" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Terms and conditions</Link>
          <Link href="/contact" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Contact</Link>
          {Auth ?
          <a href='/myprofile' className='w-8 h-8 rounded-full overflow-hidden cursor-pointer' onClick={handleLogout}>
            <img src="/pfp.png" alt="profile" />
          </a>
          : <div className='bg-blue-600 flex items-center gap-2 text-white px-4 py-3 rounded-md '>
            <FaSignInAlt />
            <Link href="/signup"> Login</Link>
          </div>}
        </div>
        <div className='flex items-center md:hidden'>
          <button onClick={() => setIsOpen(!isOpen)} className='text-2xl cursor-pointer'>
            <RiMenu3Fill />
          </button>
        </div>
      </div>
      {/* Mobile menu  */}
      <div className={`my-auto bg-white shadow-md sm:border-t-0 px-5 ${isOpen && 'border-t'}`}>
        <div className={`flex flex-col gap-4 font-medium  transition-all duration-200 overflow-hidden ${isOpen ? 'max-h-90 py-5' : 'max-h-0'}`}>
          <Link href="/" className='hover:-translate-y-1 duration-200 hover:text-blue-600' >Home</Link>
          <Link href="/about" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>About</Link>
          <Link href="/shop" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Shop</Link>
          <Link href="/T&C" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Terms and conditions</Link>
          <Link href="/contact" className='hover:-translate-y-1 duration-200 hover:text-blue-600'>Contact</Link>
          {Auth ? 
          <a href='/myprofile' className='cursor-pointer' onClick={handleLogout}>
            <p>My profile</p>
          </a>  
          : <div className='flex items-center gap-2 bg-blue-600 text-white px-2 py-2 rounded-md '>
            <FaSignInAlt />
            <Link href="/signup">Login</Link>
          </div>}
        </div>
      </div>
    </div>
  )
}
