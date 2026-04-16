"use client";

export default function SearchPanel() {
  return (
    <div className="flex items-center gap-4 min-w-70 px-4 py-2 h-6.5 bg-gray-100 rounded-[200px] lg:min-w-100">
      <input
        type="text"
        placeholder="Search products..."
        className="flex-1 px-2 py-1 text-black text-sm"
      />
      <button className="px-4 py-1">
        <img src="/icons/search.svg" alt="Search Icon" className="w-4 h-4" />
      </button>
    </div>
  );
}
