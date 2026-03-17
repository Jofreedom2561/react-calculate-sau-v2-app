import React from 'react'
import bmi from './../assets/bmi.png'
import bmr from './../assets/bmr.png'
import car from './../assets/car.png'
import logo from './../assets/logo.png'
import { Link } from 'react-router-dom'
import FooterSAU from './../components/FooterSAU'

export default function Home() {
  return (
    <>
      <div className='flex flex-col items-center mt-30 w-full'>
        <img src={logo} alt="logo" className='w-20' />
        <h1 className='font-bold text-2xl mt-5'>

        </h1>
        <h3>
          เลือกการคำนวณที่คุณต้องการจากรายการด้านล่าง
        </h3>

        {/*ปุ่ม bmr,bmr,car*/}
        <div className='flex gap-5 mt-5'>
          {/* ปุ่ม BMI */}
          <Link to='/bmi' className='w-60 shadow-lg rounded-lg p-5 flex flex-col items-center gap-3 bg-blue-50'>
            <img src={bmi} alt="bmi" className='w-25' />
            <h3 className='text-lg font-bold'>BMI (ดัชนีมวลกาย)</h3>
            <h6 className='text-xs text-center'>คำนวณว่าน้ำหนักของคุณเหมาะสมกับส่วนสูงหรือไม่</h6>
          </Link>

          {/* ปุ่ม BMR */}
          <Link to='/bmr' className='w-60 shadow-lg rounded-lg p-5 flex flex-col items-center gap-3 bg-blue-50'>
            <img src={bmr} alt="bmr" className='w-25' />
            <h3 className='text-lg font-bold'>BMR (อัตราการเผาพลาญ)</h3>
            <h6 className='text-xs text-center'>คำนวณพลังงานขั้นต่ำที่ร่างการต้องการ</h6>
          </Link>

          {/* ปุ่ม Car */}
          <Link to='/car' className='w-60 shadow-lg rounded-lg p-5 flex flex-col items-center gap-3 bg-blue-50'>
            <img src={car} alt="car" className='w-25' />
            <h3 className='text-lg font-bold'>การผ่อนชำระรถยนต์</h3>
            <h6 className='text-xs text-center'>คำนวณยอดผ่อนต่อเดือนและดอกเบี้ยรถยนต์</h6>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <FooterSAU />
    </>

  )
}
