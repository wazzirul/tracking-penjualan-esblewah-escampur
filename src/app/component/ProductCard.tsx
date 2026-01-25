'use client';
import React from 'react';
import Image, { StaticImageData } from 'next/image';

interface ProductCardProps {
  name: string;
  price: number;
  quantity: number;
  image: StaticImageData;
  primaryColor: string;
  secondaryColor: string;
  hoverColor: string;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function ProductCard({
  name,
  price,
  quantity,
  image,
  primaryColor,
  secondaryColor,
  hoverColor,
  onIncrease,
  onDecrease,
}: ProductCardProps) {
  const formatPrice = (value: number) =>
    value.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' });

  return (
    <div className="flex grow items-center gap-4 p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/30 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
      <div className="relative overflow-hidden rounded-xl">
        <Image
          src={image}
          alt={name}
          className="w-24 sm:w-28 h-24 sm:h-28 object-cover rounded-xl transition-transform duration-300 hover:scale-110"
        />
        <div 
          className="absolute inset-0 rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"
          style={{ backgroundColor: primaryColor }}
        />
      </div>
      <div className="flex flex-col grow gap-2">
        <p 
          className="text-xl sm:text-2xl font-bold"
          style={{ color: primaryColor }}
        >
          {name}
        </p>
        <p 
          className="text-base sm:text-lg font-medium"
          style={{ color: secondaryColor }}
        >
          {formatPrice(price)}
        </p>
        <div 
          className="flex items-center gap-3 mt-1"
          style={{ color: primaryColor }}
        >
          <span className="text-sm font-medium">Jumlah:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onDecrease}
              className="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-lg transition-all duration-200 active:scale-90"
              style={{ 
                backgroundColor: primaryColor,
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hoverColor}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = primaryColor}
            >
              −
            </button>
            <span 
              className="text-xl font-bold w-8 text-center tabular-nums"
              style={{ color: primaryColor }}
            >
              {quantity}
            </span>
            <button
              onClick={onIncrease}
              className="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-lg transition-all duration-200 active:scale-90"
              style={{ 
                backgroundColor: primaryColor,
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hoverColor}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = primaryColor}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
