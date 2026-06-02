export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function fetchContent() {
  const res = await fetch(`${API_URL}/api/content`);
  if (!res.ok) throw new Error("Failed to load content");
  return res.json(); // { key: { value, type } }
}

export async function submitEnquiry(data) {
  const res = await fetch(`${API_URL}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Submission failed");
  }
  return res.json();
}

// Resolve a content image/pdf value to a usable URL.
//  - http(s)://...        -> as-is
//  - /uploads/...         -> backend host
//  - 1_Resources/...      -> /1_Resources/... (served from public/)
export function mediaUrl(value) {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("/uploads/")) return `${API_URL}${value}`;
  if (value.startsWith("/")) return value;
  return `/${value}`;
}
