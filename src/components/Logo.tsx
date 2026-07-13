import { Car } from 'lucide-react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "h-12 w-12", showText = true }: LogoProps) {
  return (
    <div className="flex items-center space-x-2.5">
      <div className={`relative ${className} shrink-0 rounded-full bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 flex items-center justify-center overflow-hidden`}>
        {/* Circle with Radial shine */}
        <div className="absolute inset-0 bg-radial from-transparent to-black/30" />
        
        {/* Exact Logo Graphic inside */}
        <div className="relative flex flex-col items-center justify-center w-full h-full text-black">
          {/* Sports Car (Mustang) Silhouette Vector */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[78%] h-[58%] text-black -mt-1 drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.5)]"
          >
            {/* Highly customized, sleek sports car silhouette facing forward-right */}
            <path
              d="M10 50 C25 45, 30 38, 45 38 C55 38, 62 42, 75 44 C82 45, 88 47, 92 53 C94 56, 91 58, 86 59 C80 60, 78 61, 74 65 C72 67, 65 67, 62 67 C55 67, 52 64, 42 64 C35 64, 30 67, 24 67 C18 67, 14 62, 10 58 C8 56, 8 52, 10 50 Z"
              fill="black"
            />
            {/* Windows details */}
            <path
              d="M45 41 C50 41, 54 43, 58 45 C55 45, 48 44, 45 42 Z"
              fill="#2563eb"
              opacity="0.6"
            />
            <path
              d="M60 45 C64 45, 68 47, 72 49 C68 49, 63 47, 60 45 Z"
              fill="#2563eb"
              opacity="0.6"
            />
            {/* Wheels */}
            <circle cx="28" cy="62" r="8" fill="black" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx="28" cy="62" r="3" fill="#2563eb" />
            <circle cx="70" cy="62" r="8" fill="black" stroke="#2563eb" strokeWidth="1.5" />
            <circle cx="70" cy="62" r="3" fill="#2563eb" />
            {/* Headlight flare */}
            <path
              d="M90 54 L94 55 L90 56 Z"
              fill="#67e8f9"
            />
          </svg>
          
          {/* Logo Name directly inside circle (per the image) */}
          <span className="text-[7.5px] font-sans font-black tracking-tighter text-black uppercase -mt-2 leading-none font-mono">
            MUSTANG_KGZ
          </span>
        </div>
      </div>
    </div>
  );
}
