import React from 'react';
import Lottie from 'lottie-react';
import animationData from './animations/construction.json';

const UnderConstruction = () => {
  return (
    <div className="h-screen w-screen overflow-hidden relative bg-gradient-to-br from-blue-50 via-white to-purple-50">
      
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Main Content - Centered */}
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="w-full max-w-5xl text-center animate-fade-in">
          
          {/* Title - Smaller */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Patel Enterprise
          </h1>

          {/* Lottie Animation - Compact */}
          <div className="flex justify-center mb-4">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
              <Lottie 
                animationData={animationData} 
                loop={true}
                autoplay={true}
              />
            </div>
          </div>

          {/* Message - Compact */}
          <div className="mb-4">
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-light">
              We're building something amazing
            </p>
            <p className="text-sm sm:text-base text-gray-500 mt-1">
              Stay tuned!
            </p>
          </div>

          {/* Launching Soon Badge - Compact */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 rounded-full shadow-lg">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></span>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-white uppercase tracking-widest">
                Launching Soon
              </span>
            </div>
          </div>

          {/* Contact Info - Compact Inline */}
          <div className="mb-5">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              
              {/* Email */}
              <a 
                href="mailto:meet.patel@patelenterprise.co"
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <span className="text-xs sm:text-sm text-gray-900 font-medium">meet.patel@patelenterprise.co</span>
              </a>

              {/* Phone */}
              <a 
                href="tel:+91 73599 51901"
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span className="text-xs sm:text-sm text-gray-900 font-medium">+91 73599 51901</span>
              </a>

            </div>
          </div>

          

        </div>
      </div>

    </div>
  );
};

export default UnderConstruction;