"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-6">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        placeholder="Search (pool, pricing, campfire...)"
        className="flex-1 w-full bg-card rounded-full px-4 sm:px-5 py-3.5 sm:py-4 text-sm sm:text-base text-forest placeholder-forest/40 outline-none ring-2 ring-transparent focus:ring-gold/40 shadow-sm"
      />
      <button
        onClick={onSearch}
        className="bg-gold rounded-full px-5 sm:px-6 py-3.5 sm:py-4 flex items-center justify-center gap-2 text-white text-sm sm:text-base font-bold shadow-sm hover:brightness-105 active:scale-95 transition shrink-0"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="shrink-0">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        Search
      </button>
    </div>
  );
}
