export async function fetchHealth(): Promise<{ status: string }> {
  const res = await fetch('/health');
  return res.json();
}
