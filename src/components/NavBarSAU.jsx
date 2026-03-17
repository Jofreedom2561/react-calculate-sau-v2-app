//rfc
import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBarSAU() {
    return (
        <>
            <div className='w-full flex justify-center py-5 
                      bg-blue-500 text-white gap-5'>
                <Link to="/" className='text-white hover:text-amber-300'>
                    หน้าหลัก
                </Link>
                |
                <Link to="/bmi" className='text-white hover:text-amber-300'>
                    หน้า BMI
                </Link>
                |
                <Link to="/bmr" className='text-white hover:text-amber-300'>
                    หน้า BMR
                </Link>
                |
                <Link to="/car" className='text-white hover:text-amber-300'>
                    หน้า CAR
                </Link>
            </div>
        </>
    )
}
