interface StatsCardsProps {
  totalImages: number;
  totalUsers: number;
  todayImages: number;
}

export default function StatsCards({
  totalImages,
  totalUsers,
  todayImages,
}: StatsCardsProps) {
  const cards = [
    {
      title: "Total Images",
      value: totalImages.toLocaleString(),
      icon: "🖼️",
    },
    {
      title: "Total Users",
      value: totalUsers.toLocaleString(),
      icon: "👥",
    },
    {
      title: "Today's Images",
      value: todayImages.toLocaleString(),
      icon: "📅",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow p-6 flex items-center gap-4 border-l-4 border-[#c9a227]"
        >
          <span className="text-4xl">{card.icon}</span>
          <div>
            {/* text-[#1e3a5f] */}
            <p className="text-sm text-gray-500">{card.title}</p>
            <p className="text-2xl font-bold text-black">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}