export const categoryBreakdown = [
  { label: "Accident", percent: 0, color: "var(--color-danger)" },
  { label: "Hazard", percent: 0.3, color: "var(--color-warning)" },
  { label: "Road Closure", percent: 47.6, color: "var(--color-purple)" },
  { label: "Traffic", percent: 50.8, color: "var(--color-accent)" },
  { label: "General", percent: 1.3, color: "var(--color-cyan)" },
];

export const sentimentSplit = [
  { label: "Positive", percent: 2.4, color: "var(--color-success)" },
  { label: "Neutral", percent: 95.5, color: "var(--color-amber)" },
  { label: "Negative", percent: 2.1, color: "var(--color-danger)" },
];

export const socialPosts = [
  { author: "?? ??", handle: "@harraz_ifn", body: "Living far away from work where you need to drive 2–3 hours in traffic jam is just crazy.", time: "2:16 PM · November 9, 2021", tags: ["Traffic", "Negative"] },
  { author: "The Star", handle: "@staronline", body: "Watch where you put those traffic cones, say cops to contractors.", time: "2:11 PM · November 9, 2021", tags: ["Traffic", "Negative"] },
  { author: "Dir.", handle: "@mhidhriv", body: "Bagi aku worth the price, tapi condition tak tahu sebab tak siap lagi. Future kena hadap traffic jammed.", time: "1:37 PM · November 9, 2021", tags: ["Traffic", "Neutral"] },
  { author: "LLM Trafik", handle: "@LLMinfotrafik", body: "Terdapat kerja penyenggaraan jalan. Lorong kanan ditutup. Trafik dilokasi masih terkawal.", time: "11:10 AM · November 9, 2021", tags: ["Road Closure", "Neutral"] },
  { author: "myRAP", handle: "@myRAP_official", body: "Kereta runtuh di Km 34 LDP. Semua lorong dibuka semula. Trafik masih perlahan di kawasan berkenaan.", time: "10:45 AM · November 9, 2021", tags: ["Accident", "Neutral"] },
  { author: "LLM Trafik", handle: "@LLMinfotrafik", body: "Update: Laluan LDP arah Puchong sesak sehingga Kelang Lama interchange. Anggaran 45 minit lewat.", time: "10:22 AM · November 9, 2021", tags: ["Traffic", "Neutral"] },
  { author: "KKR Malaysia", handle: "@KKRMalaysia", body: "Kerja baik-pulih jalan sedang dijalankan selepas kejadian banjir kilat. Pengguna jalan dinasihatkan berhati-hati.", time: "9:47 AM · November 9, 2021", tags: ["Road Closure", "Neutral"] },
  { author: "KL Sentral", handle: "@KLSentral_MY", body: "Pengumuman: Perkhidmatan transit terjejas akibat kerosakan infrastruktur. Penumpang diminta bersabar dan mencari alternatif.", time: "8:30 AM · November 9, 2021", tags: ["General", "Negative"] },
];

export const postVolumeTrend = [
  { hour: "8AM", count: 45 },
  { hour: "9AM", count: 50 },
  { hour: "10AM", count: 25 },
  { hour: "11AM", count: 40 },
  { hour: "12PM", count: 32 },
  { hour: "1PM", count: 24 },
  { hour: "2PM", count: 62 },
  { hour: "3PM", count: 10 },
];

export const categoryTrend = [
  { hour: "8AM", traffic: 48, closure: 30 },
  { hour: "9AM", traffic: 46, closure: 35 },
  { hour: "10AM", traffic: 25, closure: 15 },
  { hour: "11AM", traffic: 42, closure: 25 },
  { hour: "12PM", traffic: 30, closure: 20 },
  { hour: "1PM", traffic: 20, closure: 12 },
  { hour: "2PM", traffic: 58, closure: 36 },
  { hour: "3PM", traffic: 10, closure: 8 },
];

export const publicConcernIndex = [
  { label: "Traffic Jam", status: "High", tone: "danger" as const, value: 88 },
  { label: "Road Closure", status: "High", tone: "purple" as const, value: 76 },
  { label: "Hazard", status: "Low", tone: "warning" as const, value: 18 },
  { label: "Accident", status: "Low", tone: "danger" as const, value: 8 },
];
