import React, { useState } from 'react'
import car from './../assets/car.png'
import { Link } from 'react-router-dom'
import FooterSAU from './../components/FooterSAU'
import NavBarSAU from './../components/NavBarSAU'

export default function Car() {

  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
  const [interest, setInterest] = useState(0)
  const [down, setDown] = useState(15)
  const [month, setMonth] = useState(24)
  const [result, setResult] = useState(0)

  const calculate = () => {

    const downPrice = price * (down / 100)
    const finance = price - downPrice

    const interestTotal = finance * (interest / 100) * (month / 12)

    const total = finance + interestTotal

    const perMonth = total / month

    setResult(perMonth.toFixed(2))
  }

  const clearData = () => {
    setName("")
    setPrice(0)
    setInterest(0)
    setDown(15)
    setMonth(24)
    setResult(0)
  }

  return (
    <>
      <NavBarSAU />

      <div className='w-3/5 mx-auto mt-20 flex flex-col items-center 
      shadow-lg rounded-lg p-10'>

        <h1 className='text-2xl font-bold'>Car Installment Calculator</h1>
        <h3 className='text-gray-500'>คำนวณ Car Installment</h3>

        <img src={car} alt="car" className='w-20 mt-5' />

        {/* Input */}
        <div className='w-full mt-5'>

          <h3>ชื่อผู้คำนวณ</h3>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className='w-full border border-gray-400 rounded p-2 mb-3'
          />

          <h3>ราคารถ (บาท)</h3>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className='w-full border border-gray-400 rounded p-2 mb-3'
          />

          <h3>ดอกเบี้ยต่อปี (%)</h3>
          <input
            type="number"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className='w-full border border-gray-400 rounded p-2 mb-3'
          />

          <h3>เงินดาวน์ (%)</h3>
          <div className='flex gap-3'>
            <input type="radio" name="down" value="15"
              checked={down == 15}
              onChange={(e) => setDown(e.target.value)} />
            <h3>15%</h3>

            <input type="radio" name="down" value="20"
              onChange={(e) => setDown(e.target.value)} />
            <h3>20%</h3>

            <input type="radio" name="down" value="25"
              onChange={(e) => setDown(e.target.value)} />
            <h3>25%</h3>

            <input type="radio" name="down" value="30"
              onChange={(e) => setDown(e.target.value)} />
            <h3>30%</h3>

            <input type="radio" name="down" value="35"
              onChange={(e) => setDown(e.target.value)} />
            <h3>35%</h3>
          </div>

          <div className='mt-3'>
            <h3>จำนวนเดือนที่ผ่อน</h3>

            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className='w-full border border-gray-400 rounded p-2 mb-3'
            >

              <option value="24">24 เดือน</option>
              <option value="36">36 เดือน</option>
              <option value="48">48 เดือน</option>
              <option value="60">60 เดือน</option>
              <option value="72">72 เดือน</option>
              <option value="84">84 เดือน</option>

            </select>
          </div>

        </div>

        {/* Buttons */}
        <div className='flex w-full mt-5 gap-3'>

          <button
            onClick={calculate}
            className='w-full bg-blue-600 p-3 rounded cursor-pointer 
            hover:bg-blue-800 text-white font-bold'>
            คำนวณ
          </button>

          <button
            onClick={clearData}
            className='w-full bg-gray-300 p-3 rounded cursor-pointer 
            hover:bg-gray-500 text-white font-bold'>
            ล้างข้อมูล
          </button>

        </div>

        {/* Result */}
        <div className='flex mt-5 gap-2 items-center'>
          <h3 className='text-black font-bold text-l'>ผ่อนชำระต่อเดือน</h3>
          <h3 className='text-l font-bold text-black'>
            {result} บาท
          </h3>
        </div>

        {/* Back */}
        <Link to="/" className='w-full bg-gray-300 mt-3 p-3 rounded 
        cursor-pointer hover:bg-gray-500 text-white font-bold text-center'>
          กลับหน้าหลัก
        </Link>

      </div>

      <FooterSAU />
    </>
  )
}