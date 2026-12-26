// Drive content can identify students. Whatever passes through here is published, so strip it first.

const STUDENT_WORK_KEYS = new Set(["workbook_photos"]);

// Student-work filenames can carry names and teacher marks: publish a numbered label instead.
export function publicFileName(materialKey, entry, fileName, index) {
  if (!STUDENT_WORK_KEYS.has(materialKey)) return fileName;
  return `${entry.title || "工作本"} - ${index + 1}`;
}

// "第一組:甲甲、乙乙、丙丙" → "第一組". Only lines that are nothing but a list of names.
const GROUP_ROSTER =
  /^([ \t]*第[一二三四五六七八九十]+組)[ \t]*[:：][ \t]*[\u4e00-\u9fff]{2,4}(?:[ \t]*[、,，][ \t]*[\u4e00-\u9fff]{2,4})+[ \t]*$/gm;

export function redactRosters(text) {
  return typeof text === "string" ? text.replace(GROUP_ROSTER, "$1") : text;
}
