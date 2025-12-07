import React from 'react'

const StoreName = () => {
  return (
    <div>
      <div className="border p-1 rounded-lg shadow max-w-sm ">
      <h1 className="text-5xl font-bold text-amber-500 text-center">ร้าน Mystic Bean </h1>
      <p className="text-4xl text-amber-300 text-center ">“จิบเดียว เหมือนหลุดเข้าอีกโลกหนึ่ง”</p>
    </div>
    <hr />
    <div className="flex space-x-15 font-light flex gap-7 text-3xl">
    <span className="hover:text-green-800 text-red-300">หน้าหลัก</span>
    <span className="hover:text-green-800 text-red-300">เมนู</span>
    <span className="hover:text-green-800 text-red-300">สาขาที่ใกล้เคียง</span>
    <span className="hover:text-green-800 text-red-300">อื่นๆ </span>
    </div>
    <hr />

    </div>
  )
}

export default StoreName
