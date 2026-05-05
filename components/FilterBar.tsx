"use client";

interface FilterBarProps {
  selected: string;
  onChange: (range: string) => void;
}

const FILTERS = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

export default function FilterBar({ selected, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            selected === f.value
              ? "bg-green-700 text-white"
              : "bg-white text-green-700 border border-green-700 hover:bg-green-700 hover:text-white"
          }`}
        >
          {f.label}
        </button>
      ))}

      {/* Date Picker */}
      <input
        type="date"
        onChange={(e) => {
          if (e.target.value) onChange(e.target.value);
        }}
        className="px-4 py-2 rounded-lg text-sm border border-green-700 text-green-700 cursor-pointer"
      />
    </div>
  );
}