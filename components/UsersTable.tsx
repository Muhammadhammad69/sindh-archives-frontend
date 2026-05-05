"use client";

import { UserStat } from "@/types";

interface UsersTableProps {
  users: UserStat[];
  total: number;
  isLoading: boolean;
  onUserClick: (user: string) => void;
}

export default function UsersTable({
  users,
  total,
  isLoading,
  onUserClick,
}: UsersTableProps) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      {/* <p>{isLoading ? "Loading..." : "Not loading"}</p> */}
      <table className="w-full">
        <thead className="bg-green-700 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm">#</th>
            <th className="px-6 py-3 text-left text-sm">Name</th>
            <th className="px-6 py-3 text-left text-sm">Images</th>
            <th className="px-6 py-3 text-left text-sm">Progress</th>
          </tr>
        </thead>
        {/* {body} */}
        {isLoading ? (
          <tbody>
            {[...Array(6)].map((_, i) => (
              <tr key={i} className="border-b">
                {/* Index */}
                <td className="px-6 py-4">
                  <div className="h-3 w-6 bg-gray-200 rounded animate-pulse"></div>
                </td>

                {/* Name */}
                <td className="px-6 py-4">
                  <div className="h-3 w-28 bg-gray-200 rounded animate-pulse"></div>
                </td>

                {/* Images */}
                <td className="px-6 py-4">
                  <div className="h-3 w-20 bg-gray-200 rounded animate-pulse"></div>
                </td>

                {/* Progress */}
                <td className="px-6 py-4 w-48">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 animate-pulse"></div>
                    <div className="h-3 w-10 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            {users.map((user, index) => {
              const percentage =
                total > 0 ? Math.round((user.total / total) * 100) : 0;

              return (
                <tr
                  key={user.user}
                  onClick={() => onUserClick(user.user)}
                  className="border-b hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 font-medium text-black capitalize">
                    {user.user}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-[#c9a227]">
                    {user.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 w-48">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-700 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">
                        {percentage}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        )}
      </table>
    </div>
  );
}
