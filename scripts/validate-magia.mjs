import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const app = read("../app.js");
const html = read("../index.html");
const css = read("../styles.css");
const sw = read("../sw.js");

const check = (label, condition) => {
  assert.ok(condition, label);
  console.log("PASS", label);
};

new Function(app);
check("app.js parses without syntax errors", true);

const aiStart = app.indexOf("const iaQuestions = [");
const aiEnd = app.indexOf("const iaSources = [", aiStart);
const aiBlock = app.slice(aiStart, aiEnd);
check("AI investigation contains eight questions", (aiBlock.match(/\{topic:/g) || []).length === 8);

const genericStart = app.indexOf("function renderQuestion(){");
const genericEnd = app.indexOf("function renderResult(){", genericStart);
const genericFlow = app.slice(genericStart, genericEnd);
check("Bullying and Identity use Magnetor, not the AI companion",
  genericFlow.includes("magnetorMarkup(") && !genericFlow.includes("mentorMarkup("));
check("Magnetor reuses the animated holographic brain visual",
  app.includes("iaHologramMarkup(state===") &&
  app.includes("magnetor-holographic") &&
  css.includes(".magnetor-holographic") &&
  css.includes(".magnetor-brain-visual .ia-hologram"));

const aiFlowStart = app.indexOf("function renderIAQuestion(){");
const aiFlowEnd = app.indexOf("function renderIAResult(){", aiFlowStart);
const aiFlow = app.slice(aiFlowStart, aiFlowEnd);
check("AI quiz retains its hologram and companion",
  aiFlow.includes("iaHologramMarkup(") && aiFlow.includes("mentorMarkup("));

check("profile name is rendered as text, not HTML",
  app.includes('label.textContent=visitor.name?("Olá, "+visitor.name):"Começar"') &&
  !app.includes('$("#profileOpen").innerHTML'));

const statsStart = app.indexOf("function readLearningStats(){");
const statsEnd = app.indexOf("function renderLearningStats(){", statsStart);
const statsFlow = app.slice(statsStart, statsEnd);
check("local statistics are bounded and validated",
  statsFlow.includes("Number.isFinite") &&
  statsFlow.includes("Math.min(questions,safeCount(item.correct))"));

const openStart = app.indexOf("function openQuiz(id){");
const openEnd = app.indexOf("quizDialog.addEventListener", openStart);
const openFlow = app.slice(openStart, openEnd);
check("initial quiz focus occurs after the dialog opens",
  openFlow.indexOf("quizDialog.showModal();") < openFlow.indexOf("initialHeading.focus()"));

check("both quiz reports receive keyboard focus",
  app.includes('quizContent.querySelector(".quiz-result-hero h2")') &&
  app.includes('quizContent.querySelector(".ia-report-head h1")'));

check("progress indicators expose ARIA semantics", app.includes('role="progressbar"'));
check("three category images use lazy loading", (html.match(/loading="lazy"/g) || []).length >= 3);
check("responsive layouts and reduced motion are defined",
  /@media\s*\(max-width:/.test(css) && css.includes("prefers-reduced-motion"));

check("adaptive viewport detects layout, input and motion preferences",
  app.includes("root.dataset.layout=layout") &&
  app.includes("root.dataset.input=coarse.matches") &&
  app.includes("root.dataset.motion=reduced.matches"));

const coreMatch = sw.match(/const CORE=\[([\s\S]*?)\];/);
assert.ok(coreMatch, "Service Worker CORE list exists");
const core = JSON.parse("[" + coreMatch[1] + "]");
for (const item of core) {
  const path = item === "/" ? "../index.html" : "../" + item.replace(/^\//, "");
  assert.ok(existsSync(new URL(path, import.meta.url)), "Missing Service Worker asset: " + item);
}
check("all Service Worker core assets exist", true);
check("Service Worker cache version is updated", /const CACHE="magia-shell-v13"/.test(sw));

const externalUrls = [...app.matchAll(/url:"(https?:\/\/[^"]+)"/g)].map((match) => match[1]);
check("quiz source URLs use HTTPS", externalUrls.length > 0 && externalUrls.every((url) => url.startsWith("https://")));

console.log("magIA static validation completed.");

check("all quiz journeys use the shared panel frame", app.includes("quiz-shared-panel") && app.includes("quiz-magnetor-experience"));
check("AI quiz uses the same shared flow as the other themes", app.includes('activeQuiz.questions=iaQuestions.map') && app.includes('quizDialog.classList.remove("is-fullscreen")'));
check("shared AI panel has compact mobile and landscape layouts", css.includes(".quiz-shared-panel .ia-question-cosmos-grid") && css.includes("orientation:landscape") && css.includes("max-width:680px"));

check("all three quizzes use one shared question and report renderer",
  app.includes('activeQuiz.questions=iaQuestions.map') &&
  app.includes('function renderQuestion(){') &&
  app.includes('function renderResult(){') &&
  app.includes('quiz-reflection-section'));
check("the three quiz journeys have eight narrative questions each",
  (app.match(/topic:"/g)||[]).length >= 24);
check("shared quiz interface includes story context and reflective prompts",
  app.includes('quiz-story-card') && app.includes('PISTAS PARA AUTOCONHECIMENTO') &&
  css.includes('.quiz-story-card') && css.includes('.quiz-reflection-card'));
