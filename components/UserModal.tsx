"use client";

import { useState, useEffect } from "react";
import { getUserStats, getUserStatsFilter } from "@/lib/api";
import { LoaderCircle } from 'lucide-react';


interface UserModalProps {
  user: string;
  onClose: () => void;
}

const FILTERS = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

export default function UserModal({ user, onClose }: UserModalProps) {
  const [totalImages, setTotalImages] = useState<number>(0);
  const [filteredImages, setFilteredImages] = useState<number | null>(null);
  const [selectedRange, setSelectedRange] = useState<string>("today");
  const [loading, setLoading] = useState(false);

  // Total fetch karo
  useEffect(() => {
    getUserStats(user).then((data) => {
      setTotalImages(data.total_scanning_images);
    });
  }, [user]);

  // Filter fetch karo
  useEffect(() => {
    setLoading(true);
    getUserStatsFilter(user, selectedRange)
      .then((data) => {
        setFilteredImages(data.total_scanning_images);
      })
      .catch(() => {
        setFilteredImages(0);
      })
      .finally(() => setLoading(false));
  }, [user, selectedRange]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-black capitalize">
            {user}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Total */}
        <div className="bg-green-700 rounded-xl p-4 text-white text-center mb-6">
          <p className="text-sm opacity-75">Total All Time</p>
          <p className="text-3xl font-bold">{totalImages.toLocaleString()}</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setSelectedRange(f.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                selectedRange === f.value
                  ? "bg-green-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Date Picker */}
        <input
          type="date"
          onChange={(e) => {
            if (e.target.value) setSelectedRange(e.target.value);
          }}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm mb-4"
        />

        {/* Filtered Result */}
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-500 mb-1">
            {selectedRange === "today"
              ? "Today's Images"
              : selectedRange === "yesterday"
              ? "Yesterday's Images"
              : selectedRange === "week"
              ? "This Week's Images"
              : selectedRange === "month"
              ? "This Month's Images"
              : `${selectedRange} Ki Images`}
          </p>
          {loading ? (
            <p className="text-2xl font-bold text-green-700">
              <LoaderCircle className="animate-spin inline-block mr-2" />
            </p>
          ) : (
            <p className="text-2xl font-bold text-black">
              
              {filteredImages?.toLocaleString() ?? 0}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}