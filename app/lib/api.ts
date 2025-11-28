export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://backend-cgup.onrender.com";

export async function fetchStatus() {
  try {
    const res = await fetch(`${API_URL}/`);
    if (!res.ok) throw new Error("Backend not reachable");
    return res.json();
  } catch (error) {
    console.error(error);
    return { status: "Backend offline" };
  }
}
