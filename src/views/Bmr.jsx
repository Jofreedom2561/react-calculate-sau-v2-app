import React from 'react'
import bmr from './../assets/bmr.png'
import { Link } from 'react-router-dom'
import FooterSAU from './../components/FooterSAU'
import NavBarSAU from './../components/NavBarSAU'
import { useState } from 'react'

export default function Bmr() {
  // สร้าง state สำหรับเก็บค่าข้อมูลที่เราจะต้องจัดการ (handle)
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('ชาย')
  const [bmrValue, setBmrValue] = useState('0.00')

  // ฟังก์ชันคำนวณ BMR
  const handleBMRCalClick = () => {
    // Validate ตรวจสอบเบื้องต้น
    if (weight === '' || height === '' || age === '' || weight <= 0 || height <= 0 || age <= 0) {
      alert('กรุณาตรวจสอบน้ำหนัก ส่วนสูง และอายุห้ามว่างและห้ามเป็นศูนย์หรือติดลบ')
      return
    }

    // คำนวณ BMR และแสดงผล
    if(gender === 'ชาย'){
      //BMR = 66 + (13.7 x น้ำหนักตัวเป็น กก.) + (5 x ส่วนสูงเป็น ซม.) – (6.8 x อายุ)
      let result = 66 + (13.7 * Number(weight)) + (5 * Number(height) ) - (6.8 * Number(age))
      setBmrValue(result.toFixed(2))
    }else{
      //BMR = 665 + (9.6 x น้ำหนักตัวเป็น กก.) + (1.8 x ส่วนสูงเป็น ซม.) – (4.7 x อายุ)
      let result = 665 + (9.6 * Number(weight)) + (1.8 * Number(height) ) - (4.7 * Number(age))
      setBmrValue(result.toFixed(2))
    }
  }

  // ฟังก์ชันรีเซ็ตข้อมูล
  const handleBMRResetClick = () => {
    setWeight('')
    setHeight('')
    setAge('')
    setGender('ชาย')
    setValue('0.00')
  }

  return (
    <>
      {/* NavBar */}
      <NavBarSAU />

      <div className='w-3/5 mx-auto mt-20 flex flex-col items-center 
    shadow-lg rounded-lg p-10'>
        {/*ส่วนหัว */}
        <h1 className='text-2xl font-bold'>BMR Calculator</h1>
        <h3 className='text-gray-500'>คำนวณ BMR</h3>
        <img src={bmr} alt="bmr" className='w-20 mt-5' />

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
          <h3 className=''>ป้อนอายุ (ปี) </h3>
          <input value={age} onChange={(e) => setAge(e.target.value)}
            type="number" placeholder='เช่น 25'
            className='w-full border border-gray-400 rounded p-2 mb-3' />
          <h3 className=''>เพศ </h3>
          <div className='flex gap-3'>
            <input checked={gender === 'ชาย'} onChange={(e) => setGender(e.target.value)}
              type="radio" name="gender" value="ชาย" />
            <h3>ชาย</h3>
          </div>
          <div className='flex gap-3'>
            <input checked={gender === 'หญิง'} onChange={(e) => setGender(e.target.value)}
              type="radio" name="gender" value="หญิง" />
            <h3>หญิง</h3>
          </div>

        </div>

        {/*ปุ่ม คำนวน รีเซ็ต*/}
        <div className='flex w-full mt-5 gap-3'>
          <button onClick={handleBMRCalClick}
            className='w-full bg-purple-600  p-3 rounded cursor-pointer 
                        hover:bg-purple-800 text-white font-bold'>
            <h3>คำนวณ BMR</h3>
          </button>
          <button onClick={handleBMRResetClick}
            className='w-full bg-red-500 p-3 rounded cursor-pointer 
                        hover:bg-red-500 text-white font-bold'>
            <h3>รีเซ็ต</h3>
          </button>
        </div>

        {/*ผลการคำนวน */}
        <div className='flex mt-5 gap-2 items-center'>
          <h3>ค่า BMR ที่คำนวณได้</h3>
          <h3 className='text-2xl font-bold text-blue-600'>{bmrValue} kcal/วัน</h3>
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
