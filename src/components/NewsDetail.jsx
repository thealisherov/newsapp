import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { OrbitProgress } from "react-loading-indicators";

const NewsDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading,setLoading]= useState(true)
  
  useEffect(()=>{
setTimeout(() => {
  setLoading(false)
}, 800);
  },[])

if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <OrbitProgress color="#32cd32" size="large" text="" textColor="" />
      </div>
    );
  }

  if (!state || !state.article) {
    return (
      <div className="text-center mt-10">
        <p>❌ Ma’lumot topilmadi.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Orqaga qaytish
        </button>
      </div>
    );
  }
  
  const { article } = state;
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-10">
      <div className="relative w-full h-80 mb-6">
        <img
          src={article.urlToImage || "/placeholder.jpg"}
          alt={article.title}
          className="w-full h-full object-cover rounded-xl shadow-md"
        />
        <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-lg">
          {new Date(article.publishedAt).toLocaleDateString()}
        </div>
      </div>

      {/* Matn qismi */}
      <div className="px-2 md:px-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-snug">
          {article.title}
        </h1>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
          {article.description || "No description available for this article."}
        </p>

        {/* Asosiy matn (content) */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8">
          {article.content || ""}
        </p>

       
        <div className="flex justify-center">
          <button
            onClick={() => navigate(-1)}
            className="cursor-pointer bg-blue-700 hover:bg-blue-800 font-semibold text-white text-base px-8 py-3 rounded-xl shadow-md transition-all duration-300"
          >
            ← Ortga qaytish
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
