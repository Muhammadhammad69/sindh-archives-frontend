export async function getAllStats() {
  const res = await fetch("/api/read?endpoint=all", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch all stats");
  return res.json();
}

export async function getUserStats(name: string) {
  const res = await fetch(`/api/read?endpoint=user&name=${name}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch user stats");
  return res.json();
}

export async function getAllStatsFilter(range: string) {
  const res = await fetch(`/api/read?endpoint=filter&range=${range}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch filtered stats");
  return res.json();
}

export async function getUserStatsFilter(name: string, range: string) {
  const res = await fetch(
    `/api/read?endpoint=user-filter&name=${name}&range=${range}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch user filtered stats");
  return res.json();
}