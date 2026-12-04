const assert = require("node:assert/strict");

global.window = {};
require("../js/horse.js");
require("../js/data.js");
require("../js/quizzes.js");

const { NERVDATA: data, HORSE_SVG: horse } = window;
const regionIds = data.regions.map(({ id }) => id);
assert.equal(new Set(regionIds).size, regionIds.length);
assert.deepEqual([...data.tour].sort(), [...regionIds].sort());

for (const { id, system } of data.regions) {
  assert.ok(data.systems.some((entry) => entry.id === system), id);
  assert.ok(horse.hotspots[id], `Kartpunkt saknas för ${id}`);
  assert.ok(horse.pathways[id]?.length, `Nervbana saknas för ${id}`);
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

console.log(`${regionIds.length} kartområden och ${seenQuestions.size} quizfrågor validerade.`);
