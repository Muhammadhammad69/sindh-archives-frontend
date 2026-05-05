"use client";

import { useState, useEffect, useCallback } from "react";
import StatsCards from "@/components/StatsCards";
import FilterBar from "@/components/FilterBar";
import UsersTable from "@/components/UsersTable";
import UserModal from "@/components/UserModal";
import { getAllStats, getAllStatsFilter } from "@/lib/api";
import { UserStat } from "@/types";

export default function Home() {
  const [users, setUsers] = useState<UserStat[]>([]);
  const [totalImages, setTotalImages] = useState(0);
  const [todayImages, setTodayImages] = useState(0);
  const [selectedRange, setSelectedRange] = useState("today");
  const [filteredUsers, setFilteredUsers] = useState<UserStat[]>([]);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // All stats fetch karo
  useEffect(() => {
    getAllStats().then((data) => {
      setUsers(data.users);
      setTotalImages(data.total_scanning_images);
      setLoading(false);
    });

    // Aaj ki images
    getAllStatsFilter("today").then((data) => {
      setTodayImages(data.total_scanning_images);
    });
  }, []);

  // Filter change hone par
  const handleFilterChange = useCallback(async (range: string) => {
    setSelectedRange(range);
    setLoading(true);
    try {
      const data = await getAllStatsFilter(range);
      setFilteredUsers(data.users);
      setFilteredTotal(data.total_scanning_images);
    } catch {
      setFilteredUsers([]);
      setFilteredTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  // Default today filter
  useEffect(() => {
    handleFilterChange("today");
  }, [handleFilterChange]);

  const isFiltered = filteredUsers.length > 0;

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-green-700 text-white py-6 px-8 shadow">
        <h1 className="text-2xl font-bold">
          Sindh Archives Digitalization Dashboard
        </h1>
        <p className="text-sm opacity-75 mt-1">Scanning Tracker System</p>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
        {/* Stats Cards */}
        <StatsCards
          totalImages={totalImages}
          totalUsers={users.length}
          todayImages={todayImages}
        />

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500 mb-3 font-medium">Filter By:</p>
          <FilterBar selected={selectedRange} onChange={handleFilterChange} />
        </div>
        
       

        {/* Users Table */}
        {/* {loading ? (
          <div className="text-center py-10 text-[#1e3a5f] font-medium">
            Loading ....
          </div>
        ) : ( */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-black">
                Users —{" "}
                {selectedRange === "today"
                  ? "Today"
                  : selectedRange === "yesterday"
                    ? "Yesterday"
                    : selectedRange === "week"
                      ? "This Week"
                      : selectedRange === "month"
                        ? "This Month"
                        : selectedRange}
              </h2>
              <p className="text-sm text-gray-500">
                Total:{" "}
                <span className="font-bold text-[#c9a227]">
                  {(isFiltered ? filteredTotal : totalImages).toLocaleString()}
                </span>
              </p>
            </div>

            <UsersTable
              users={isFiltered ? filteredUsers : users}
              total={isFiltered ? filteredTotal : totalImages}
              isLoading={loading}
              onUserClick={setSelectedUser}
            />
          </div>
        {/* )} */}
      </div>

      {/* User Modal */}
      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </main>
  );
}
