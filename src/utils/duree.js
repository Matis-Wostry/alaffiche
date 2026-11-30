// 94 -> "1h34"
export function formatDuree(duree) {
  const heures = Math.floor(duree / 60);
  const minutes = String(duree % 60).padStart(2, "0");
  return `${heures}h${minutes}`;
}
