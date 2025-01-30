import React from 'react';
import Spline from '@splinetool/react-spline';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen bg-black relative">
      {/* Full-screen Spline Model */}
      <Spline 
        scene="https://prod.spline.design/WnTeMAR0cVZX9gyq/scene.splinecode"
        className="w-full h-full"
      />

      {/* Home Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-purple-600 text-white text-lg font-semibold rounded-lg hover:bg-purple-700 transition"
      >
        Home
      </button>
    </div>
  );
}
