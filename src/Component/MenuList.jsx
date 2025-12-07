import React from 'react'
import MyButton from './MyButton';

function MenuList() {
  return (
    <div>
    <div className="border p-4 rounded-lg shadow max-w-sm">
      <img src="https://chaodoi.co.th/wp-content/uploads/2023/11/resize_1-01.jpeg" alt="cappuccino" />
      <h2 className="text-xl font-bold mb-2">cappuccino</h2>
      <MyButton/>
    </div>
    <div className="border p-4 rounded-lg shadow max-w-sm">
      <img src="https://santipanich.com/wp-content/uploads/2021/05/closeup-classic-fresh-espresso-served-dark-surface.jpg" alt="Espresso" />
      <h2 className="text-xl font-bold mb-2">Espresso</h2>
      <MyButton/>
    </div>
    <div className="border p-4 rounded-lg shadow max-w-sm">
      <img src="https://static.wixstatic.com/media/6fefa3_e20042cc1d234e90902bbdd7ac9760ee~mv2.jpg" alt="ELatte" />
      <h2 className="text-xl font-bold mb-2">Latte</h2>
      <MyButton/>
    </div>
    <div className="border p-4 rounded-lg shadow max-w-sm">
      <img src="https://chaodoi.co.th/wp-content/uploads/2024/11/%E0%B8%A3%E0%B8%A7%E0%B8%A1-4-%E0%B9%80%E0%B8%A1%E0%B8%99%E0%B8%B9%E0%B8%A1%E0%B8%B1%E0%B8%97%E0%B8%89%E0%B8%B0%E0%B8%A2%E0%B8%AD%E0%B8%94%E0%B8%99%E0%B8%B4%E0%B8%A2%E0%B8%A1%E0%B8%88%E0%B8%B2%E0%B8%81%E0%B8%8A%E0%B8%B2%E0%B8%A7%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%84%E0%B8%AD%E0%B8%9F%E0%B8%9F%E0%B8%B5%E0%B9%88.jpg" alt="Matcha" />
      <h2 className="text-xl font-bold mb-2">Matcha</h2>
      <MyButton/>
    </div>
    <div className="border p-4 rounded-lg shadow max-w-sm">
      <img src="https://doithaicoffee.com/wp-content/uploads/2022/08/005F0D94-3140-42F9-9746-A0E88745FB23.jpeg" alt="Mocha" />
      <h2 className="text-xl font-bold mb-2">Mocha</h2>
      <MyButton/>
    </div>
    </div>

  );
  
}


export default MenuList
