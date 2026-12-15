import assert from "node:assert/strict";
import vm from "node:vm";
import { existsSync, readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const app = read("../app.js"), html = read("../index.html"), css = read("../styles.css"), sw = read("../sw.js");
const check = (label, condition) => { assert.ok(condition, label); console.log("PASS", label); };
new Function(app);
check("app.js parses without syntax errors", true);
check("three quiz themes are defined", ["ia:{","bullying:{","identidade:{"].every(key=>app.includes(key)));
check("36 discovery entries are defined", (app.match(/^\[/gm)||[]).length >= 36);
check("all themes use the shared Magnetor brain and question renderer", app.includes("magnetorMarkup(") && app.includes("iaHologramMarkup(") && app.includes("function renderQuestion(){"));
check("Você Sabia discovery appears before each question", app.includes("quiz-discovery-card") && app.includes("VOCÊ SABIA?"));
check("PANKARÁ journey is not scored or used to classify identity", app.includes('category:"POVO PANKARÁ"') && app.includes("noScore:true") && app.includes("Autorreconhecimento não é uma prova"));
check("quiz no longer marks answers right or wrong", app.includes("function renderApproach(){") && app.includes("SUA ESCOLHA") && !app.includes("RESPOSTA CORRETA"));
check("all quiz results include circular charts, dimension maps, and a real-world next step", app.includes("shared-map-ring") && app.includes("shared-dimension-grid") && app.includes("shared-next-step") && app.includes("quiz-closing-choice"));
check("all three quizzes include a final action-choice step", app.includes("Interromper a situação com segurança") && app.includes("Ouvir os mais velhos") && app.includes("Conferir informações em fontes confiáveis") && app.includes("renderIAApproach"));
check("PANKARÁ journey cites constitutional and Indigenous education references", app.includes("Constituição Federal, artigo 231") && app.includes("Lei nº 11.645/2008"));
check("bullying journey cites Brazilian legislation", app.includes("Lei nº 13.185/2015") && app.includes("Lei nº 14.811/2024"));
check("all three cards show 12 discoveries", (html.match(/12 descobertas/g)||[]).length===3);
check("PANKARÁ card has dedicated title and community-led framing", html.includes("Autorreconhecimento<br>PANKARÁ") && html.includes("vozes da comunidade"));
check("discovery and theme styles exist", css.includes(".quiz-discovery-card") && css.includes(".quiz-theme-identidade") && css.includes(".quiz-theme-bullying"));
const m=sw.match(/const CORE=\[([\s\S]*?)\];/);
check("service worker core assets exist", !!m && JSON.parse("["+m[1]+"]").every(x=>existsSync(new URL(x==="/"?"../index.html":"../"+x.replace(/^\//,""),import.meta.url))));
check("service worker cache is v18", sw.includes("magia-shell-v18"));
check("HTML loads the current versioned deferred app script", /app\.js\?v=18[^"]*["][^>]*defer/.test(html));
check("quiz dialog has native and fallback open paths", app.includes("showQuizDialog(fullscreen=false)") && app.includes("dialog-fallback-open"));
check("IA quiz opens the full-screen dialog", app.includes("showQuizDialog(true)"));
check("quiz close control is wired", app.includes('$("#quizClose").addEventListener("click",closeQuizDialog)'));
check("service worker is registered on supported browsers", app.includes('navigator.serviceWorker.register("/sw.js")'));
check("responsive layout and reduced motion remain", /@media\s*\(max-width:/.test(css) && css.includes("prefers-reduced-motion"));
// Runtime smoke test: execute the real app.js with a tiny DOM harness and
// dispatch clicks exactly as a user would on each quiz card.
class TestElement {
 constructor(quizId=null){this.quizId=quizId;this.listeners={};this.textContent="";this.value="";}
 closest(){return this;}
 getAttribute(name){return name==="data-quiz"?this.quizId:null;}
 addEventListener(type,fn){this.listeners[type]=fn;}
 focus(){}
}
function runQuizClickSmoke(quizId,expectedText){
 const listeners={};
 const generic=new TestElement();
 const content={innerHTML:"",querySelectorAll(){return[];},querySelector(){return null;}};
 const dialog={
  open:false,listeners:{},
  classList:{add(){},remove(){},contains(){return false;}},
  addEventListener(type,fn){this.listeners[type]=fn;},
  showModal(){this.open=true;},
  close(){this.open=false;},
  setAttribute(){this.open=true;},
  removeAttribute(){this.open=false;}
 };
 const document={
  body:{classList:{add(){},remove(){}}},
  querySelector(selector){
   if(selector==="#quizDialog")return dialog;
   if(selector==="#quizContent")return content;
   if(selector==="#year")return generic;
   return new TestElement();
  },
  addEventListener(type,fn){listeners[type]=fn;}
 };
 class Element extends TestElement {}
 const navigator={};
 vm.runInNewContext(app,{document,Element,navigator,Date,console});
 const target=new Element(quizId);
 let prevented=false;
 listeners.click({target,preventDefault(){prevented=true;}});
 assert.equal(prevented,true,quizId+" click should prevent default navigation");
 assert.equal(dialog.open,true,quizId+" click should open quiz dialog");
 assert.ok(content.innerHTML.includes(expectedText),quizId+" should render its own quiz screen");
}
runQuizClickSmoke("ia","Entenda a IA.");
runQuizClickSmoke("bullying","O bullying é uma intimidação sistemática");
runQuizClickSmoke("identidade","A identidade de um povo indígena");
console.log("PASS runtime click smoke test for IA, Bullying and PANKARÁ");

check("IA quiz uses one 12-question source derived from quizSets", app.includes("const iaQuestions=quizSets.ia.questions.map") && app.includes("let iaStep=0,iaAnswers=[];"));
check("IA investigation defines exactly four UNESCO competency dimensions", ["human","ethics","tech","design"].every(id=>app.includes('id:"'+id+'"')) && app.includes("const iaQuestionDimension="));
check("IA question bank is divided into three questions per dimension", app.includes('["tech","human","tech","ethics","ethics","design","human","design","tech","human","ethics","design"]'));
check("IA intro and progress use 12 questions, not the legacy eight-step flow", app.includes("12 QUESTÕES") && app.includes(" / 12") && !app.includes(" / 08"));
check("IA report includes four dimension-specific results and learning recommendations", app.includes("ia-v2-dimension-results") && app.includes("INDICADOR DE APRENDIZAGEM") && app.includes("PRÓXIMA FRONTEIRA DE APRENDIZAGEM"));
check("IA includes a separate practical action choice before its report", app.includes("function renderIAApproach()") && app.includes("Qual atitude você pretende colocar em prática?") && app.includes("renderIAApproach();"));
check("IA report discloses that it is not a validated psychological instrument", app.includes("Não é avaliação psicológica") && app.includes("instrumento psicométrico validado"));
check("IA quiz cites the official UNESCO 2024 student competency framework", app.includes("AI Competency Framework for Students (2024)") && app.includes("ai-competency-framework-students"));
console.log("magIA discovery validation completed.");

check("Bullying and PANKARÁ use dimension-based research reports", app.includes("const quizReportDimensions=") && app.includes("shared-dimension-grid") && app.includes("shared-report-disclaimer"));
check("Bullying report scores knowledge by the answer key, not keyword guesses", app.includes("answers[i]===q.correct") && !app.includes("let g=\"Conhecimento e participação\""));
check("PANKARÁ report explicitly avoids identity scoring and classification", app.includes("esta atividade não pontua identidade") && app.includes("sem pontuação ou classificação"));
check("All generic quiz reports include selected approach, question review, and sources", app.includes("SUA ABORDAGEM ESCOLHIDA") && app.includes("TRILHA COMPLETA") && app.includes("PESQUISA, LEGISLAÇÃO E FONTES"));
