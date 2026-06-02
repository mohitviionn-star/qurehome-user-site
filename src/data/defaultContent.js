// Builds a flat { key: value } map and a { key: type } map from the canonical
// content array. Used as offline fallback before/if the API responds.
import { contentItems } from "./seedContent.js";

export const defaultContent = Object.fromEntries(
  contentItems.map((i) => [i.key, i.value])
);

export const contentTypes = Object.fromEntries(
  contentItems.map((i) => [i.key, i.type])
);

export default defaultContent;
