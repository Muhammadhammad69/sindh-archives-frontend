"use client";

import { UserStat } from "@/types";

interface UsersTableProps {
  users: UserStat[];
  total: number;
  onUserClick: (user: string) => void;
}

export default function UsersTable({
  users,
  total,
  onUserClick,
}: UsersTableProps) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-[#1e3a5f] text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm">#</th>
            <th className="px-6 py-3 text-left text-sm">Name</th>
            <th className="px-6 py-3 text-left text-sm">Images</th>
            <th className="px-6 py-3 text-left text-sm">Progress</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => {
            const percentage = total > 0
              ? Math.round((user.total / total) * 100)
              : 0;

            return (
              <tr
                key={user.user}
                onClick={() => onUserClick(user.user)}
                className="border-b hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 text-sm text-gray-500">
                  {index + 1}
                </td>
                <td className="px-6 py-4 font-medium text-[#1e3a5f] capitalize">
                  {user.user}
                </td>
                <td className="px-6 py-4 text-sm font-bold text-[#c9a227]">
                  {user.total.toLocaleString()}
                </td>
                <td className="px-6 py-4 w-48">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#1e3a5f] h-2 rounded-full"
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
      </table>
    </div>
  );
}