import { useSelector } from "react-redux";
import { defaultContent } from "../data/defaultContent.js";

// Central content accessor used by every section component.
//   c(key)      -> string value (falls back to baked-in default)
//   list(key)   -> parsed JSON array/object (falls back to default)
export function useContent() {
  const data = useSelector((s) => s.content.data);

  const c = (key) => (data[key] ?? defaultContent[key] ?? "");

  const list = (key) => {
    const raw = data[key] ?? defaultContent[key] ?? "[]";
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  };

  return { c, list };
}
