import React from 'react'
import { Link } from 'react-router-dom';
const Notfound = () => {

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
      <h1 className="text-8xl font-extrabold text-purple-600 mb-4">404</h1>
      <h2 className="text-3xl font-semibold text-gray-800 mb-2">
        Sahifa topilmadi 😔
      </h2>
      <p className="text-gray-600 mb-6">
        Kechirasiz, siz izlayotgan sahifa mavjud emas yoki o‘chirilgan.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all duration-300"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}


export default Notfound