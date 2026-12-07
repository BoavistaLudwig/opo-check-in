/** Shared verification stamp. "2026-12" → "Checked Dec 2026". */
export function checkedStamp(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})/);
  if (!match) return `Checked ${iso}`;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = months[Number(match[2]) - 1] ?? match[2];
  return `Checked ${month} ${match[1]}`;
}
