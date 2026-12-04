const assert = require("node:assert/strict");

global.window = {};
require("../js/horse.js");
require("../js/data.js");
require("../js/quizzes.js");
require("../js/practice-data.js");
require("../js/anatomy-data.js");

const { NERVDATA: data, HORSE_SVG: horse } = window;
const regionIds = data.regions.map(({ id }) => id);
assert.equal(new Set(regionIds).size, regionIds.length);
assert.deepEqual([...data.tour].sort(), [...regionIds].sort());
assert.deepEqual(data.practice.crops.flatMap(({ regions }) => regions).sort(), [...regionIds].sort());

for (const { id, system } of data.regions) {
  assert.ok(data.systems.some((entry) => entry.id === system), id);
  assert.ok(horse.hotspots[id], `Kartpunkt saknas för ${id}`);
  assert.ok(horse.pathways[id]?.length, `Nervbana saknas för ${id}`);
}

for (const { viewBox, regions } of data.practice.crops) {
  const [left, top, width, height] = viewBox;
  const minDistance = width * 0.15;
  const points = regions.map((id) => horse.hotspots[id]);
  const apart = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) >= minDistance;
  for (const point of points) {
    assert.ok(point.x > left && point.x < left + width && point.y > top && point.y < top + height);
    const candidates = points.filter((other) => apart(point, other));
    assert.ok(candidates.some((a) => candidates.some((b) => apart(a, b))), "Kartövningen behöver tre åtskilda punkter");
  }
}

for (const signal of data.practice.signals) {
  assert.ok(horse.pathways[signal.region]?.length, signal.title);
  assert.ok(signal.steps.length > 2 && new Set(signal.steps).size === signal.steps.length, signal.title);
  assert.ok(signal.mapNote.trim() && signal.explain.trim(), signal.title);
}
assert.equal(new Set(data.practice.signals.map(({ id }) => id)).size, data.practice.signals.length);

const terms = new Set(data.glossary.map(({ term }) => term));
assert.equal(terms.size, data.glossary.length);
for (const pair of data.practice.comparisons) {
  const options = pair.regions || pair.terms;
  assert.ok(options.length === 2 && new Set(options).size === 2, pair.title);
  assert.ok(options.every((id) => pair.regions ? regionIds.includes(id) : terms.has(id)), pair.title);
  assert.ok(pair.question.trim() && pair.answer.trim(), pair.title);
}

const { innervation, cordParts, cordQuestions, landmarks, landmarkCrops } = data.anatomy;
const muscles = new Set();
for (const row of innervation) {
  assert.ok(regionIds.includes(row.region) && row.nerve && row.muscle && row.movement, row.nerve);
  assert.ok(!muscles.has(row.muscle), `Duplicerad muskel i övningen: ${row.muscle}`);
  muscles.add(row.muscle);
  const otherNerves = innervation.filter((item) => item.group === row.group && item.nerve !== row.nerve);
  assert.ok(new Set(otherNerves.map(({ nerve }) => nerve)).size >= 2, row.nerve);
}

const cordIds = new Set(cordParts.map(({ id }) => id));
assert.equal(cordIds.size, cordParts.length);
for (const part of cordParts) assert.ok(part.name && part.explanation);
for (const { question, answer } of cordQuestions) assert.ok(question && cordIds.has(answer));

assert.equal(new Set(landmarks.map(({ id }) => id)).size, landmarks.length);
for (const point of landmarks) {
  const [left, top, width, height] = landmarkCrops[point.group].viewBox;
  assert.ok(point.x > left && point.x < left + width && point.y > top && point.y < top + height, point.name);
  assert.ok(landmarks.filter((item) => item.group === point.group).length >= 3, point.name);
  assert.ok(point.prompt && point.answer, point.name);
}

assert.equal(data.quizzes.length, 4);
assert.equal(new Set(data.quizzes.map(({ id }) => id)).size, data.quizzes.length);
const seenQuestions = new Set();

for (const { id, questions } of data.quizzes) {
  assert.equal(questions.length, 24, id);
  assert.equal(questions.filter(({ multi }) => multi).length, 3, id);

  for (const { q, explain, options, multi } of questions) {
    const key = q.trim().toLocaleLowerCase("sv");
    assert.ok(key && explain.trim(), id);
    assert.ok(!seenQuestions.has(key), `Duplicerad fråga: ${q}`);
    seenQuestions.add(key);

    assert.equal(options.length, 4, q);
    const labels = options.map(({ text }) => text.trim().toLocaleLowerCase("sv"));
    assert.ok(labels.every(Boolean) && new Set(labels).size === labels.length, q);
    assert.ok(options.every(({ correct }) => typeof correct === "boolean"), q);
    const count = options.filter(({ correct }) => correct).length;
    assert.ok(multi ? count > 1 && count < options.length : count === 1, q);
  }
}

console.log(`${regionIds.length} kartområden, ${seenQuestions.size} quizfrågor och anatomifördjupningen validerade.`);
