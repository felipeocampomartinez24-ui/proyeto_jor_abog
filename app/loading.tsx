import React from 'react';

export default function Loading() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12 space-y-4">
        <div className="h-3 w-28 rounded bg-[#E5E7EB]" />
        <div className="h-9 w-2/3 rounded bg-[#E5E7EB]" />
        <div className="h-[2px] w-16 bg-[#B48A3E]/50" />
        <div className="h-4 w-full max-w-2xl rounded bg-[#F3F4F6]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[4px] overflow-hidden"
          >
            <div className="aspect-video w-full bg-[#F3F4F6]" />
            <div className="p-6 space-y-3">
              <div className="h-3 w-24 rounded bg-[#E5E7EB]" />
              <div className="h-5 w-5/6 rounded bg-[#E5E7EB]" />
              <div className="h-4 w-full rounded bg-[#F3F4F6]" />
              <div className="h-4 w-4/5 rounded bg-[#F3F4F6]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
