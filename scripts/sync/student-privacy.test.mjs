import test from "node:test";
import assert from "node:assert/strict";
import { publicFileName, redactRosters } from "./student-privacy.mjs";

test("student-work filenames become a numbered label", () => {
  assert.equal(publicFileName("workbook_photos", { title: "工作本 1" }, "西遊記OK-4A甲乙_0.jpg", 0), "工作本 1 - 1");
  assert.equal(publicFileName("workbook_photos", {}, "甲乙.jpg", 4), "工作本 - 5");
});

test("other materials keep their filename", () => {
  assert.equal(publicFileName("songs_audio", { title: "歌曲" }, "開場曲.m4a", 0), "開場曲.m4a");
});

test("group rosters lose the names and keep the group", () => {
  assert.equal(redactRosters("標題\r\n第一組:甲甲、乙乙、丙丙\r\n內文"), "標題\r\n第一組\r\n內文");
  assert.equal(redactRosters("第十二組： 甲甲乙, 丙丙"), "第十二組");
});

test("ordinary text is untouched", () => {
  const text = "第一組:討論工業革命帶來的影響，並上台報告\n小吃店、麵包店、文具店\n第二組完成";
  assert.equal(redactRosters(text), text);
  assert.equal(redactRosters(null), null);
});
