import React from 'react'
import bmi from './../assets/bmi.png'
import { Link } from 'react-router-dom'
import FooterSAU from './../components/FooterSAU'
import NavBarSAU from './../components/NavBarSAU'
import { useState } from 'react'

export default function Bmi() {
  // สร้าง state สำหรับเก็บค่าข้อมูลที่เราจะต้องจัดการ (handle)
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmiValue, setBmiValue] = useState('0.00')
  const [bmiResult, setBmiResult] = useState('XXXXX')

  // ฟังก์ชันคำนวณ BMI
  const handleBMICalClick = () => {
    // Validate ตรวจสอบเบื้องต้น
    if (weight === '' || height === '' || weight <= 0 || height <= 0) {
      alert('กรุณาตรวจสอบน้ำหนักและส่วนสูงห้ามว่างและห้ามเป็นศูนย์หรือติดลบ')
      return
    }

    // คำนวณ BMI และแสดงผล
    let result = Number(weight) / ((Number(height) / 100) * (Number(height) / 100))
    setBmiValue(result.toFixed(2))

    // แปลผล และแสดงผล
    if (result < 18.5) {
      setBmiResult('ผอมเกินไป')
    } else if (result <= 24.9) {
      setBmiResult('หุ่นปกติ 😍')
    } else if (result <= 29.9) {
      setBmiResult('เริ่มอ้วนแล้วนะ 😁')
    } else if (result <= 34.9) {
      setBmiResult('โรคอ้วนระยะที่ 1  😟')
    } else if (result <= 39.9) {
      setBmiResult('โรคอ้วนระยะที่ 2  😒')
    } else {
      setBmiResult('โรคอ้วนระยะสุดท้าย  😱')
    }
  }

  // ฟังก์ชันรีเซ็ตข้อมูล
  const handleBMIResetClick = () => {
    setWeight('')
    setHeight('')
    setBmiValue('0.00')
    setBmiResult('XXXXX')
  }

  return (
    <>
      {/* NavBar */}
      <NavBarSAU />

      {/* ส่วนของการทำงาน BMI */}
      <div className='w-3/5 mx-auto mt-20 flex flex-col items-center 
    shadow-lg rounded-lg p-10'>
        {/*ส่วนหัว */}
        <h1 className='text-2xl font-bold'>BMI Calculator</h1>
        <h3 className='text-gray-500'>คำนวณ BMI</h3>
        <img src={bmi} alt="bmi" className='w-20 mt-5' />

        {/*Input */}
        <div className='w-full mt-5'>
          <h3 className=''>ป้อนน้ำหนัก (กิโลกรัม) </h3>
          <input value={weight} onChange={(e) => setWeight(e.target.value)}
            type="number" placeholder='เช่น 65'
            className='w-full border border-gray-400 rounded p-2 mb-3' />
          <h3 className=''>ป้อนส่วนสูง (เซนติเมตร) </h3>
          <input value={height} onChange={(e) => setHeight(e.target.value)}
            type="number" placeholder='เช่น 170'
            className='w-full border border-gray-400 rounded p-2 mb-3' />
        </div>

        {/*ปุ่ม คำนวณ รีเซ็ต*/}
        <button onClick={handleBMICalClick}
          className='w-full bg-blue-600 mt-5 p-3 rounded cursor-pointer 
                        hover:bg-blue-800 text-white font-bold'>
          <h3>คำนวณ BMI</h3>
        </button>
        <button onClick={handleBMIResetClick}
          className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer 
                        hover:bg-gray-500 text-white font-bold'>
          <h3>รีเซต</h3>
        </button>

        {/*ผลการคำนวน */}
        <div className='flex mt-5 gap-2 items-center'>
          <h3>ค่า BMI ที่คำนวณได้</h3>
          <h3 className='text-2xl font-bold text-blue-600'>{bmiValue}</h3>
        </div>
        {/* การแปลผล */}
        <div className='flex mt-5 gap-2 items-center'>
          <h3>การแปลผล</h3>
          <h3 className='text-2xl font-bold text-blue-600'>{bmiResult}</h3>
        </div>

        {/*กลับหน้าหลัก*/}
        <Link to="/" className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer 
                        hover:bg-gray-500 text-white font-bold text-center'>
          <h3>กลับหน้าหลัก</h3>
        </Link>
      </div>

      {/* Footer */}
      <FooterSAU />
    </>
  )
}
