import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      <div className="relative">
        {/* Phone Frame */}
        <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl">
          {/* Screen */}
          <div className="bg-white rounded-[2.5rem] overflow-hidden w-[390px] h-[844px] relative">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50"></div>
            
            {/* Content */}
            <div className="w-full h-full overflow-y-auto">
              {children}
            </div>
          </div>
          
          {/* Side Button */}
          <div className="absolute right-0 top-32 w-1 h-16 bg-gray-800 rounded-l"></div>
          
          {/* Volume Buttons */}
          <div className="absolute left-0 top-28 w-1 h-12 bg-gray-800 rounded-r"></div>
          <div className="absolute left-0 top-44 w-1 h-12 bg-gray-800 rounded-r"></div>
        </div>
      </div>
    </div>
  );
}