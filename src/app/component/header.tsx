import React from 'react';

function Header() {
  return (
    <header className="relative w-full max-w-2xl animate-fade-in">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-(family-name:--montserrat) bg-gradient-to-r from-[#EB5A3C] via-[#EC7FA9] to-[#EB5A3C] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
          Tracking Penjualan
        </h1>
        <p className="mt-2 text-lg sm:text-xl text-[#EB5A3C]/80 font-medium">
          Es Campur & Es Blewah
        </p>
        <div className="mt-3 flex justify-center gap-2">
          <span className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>🧊</span>
          <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>🍈</span>
          <span className="text-2xl animate-bounce" style={{ animationDelay: '0.4s' }}>🍧</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
