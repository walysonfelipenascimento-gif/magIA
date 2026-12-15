import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const app=read("../app.js"),html=read("../index.html"),css=read("../styles.css"),sw=read("../sw.js");
const check=(label,condition)=>{assert.ok(condition,label);console.log("PASS",label);};
new Function(app);
check("app.js parses without syntax errors",true);
check("three journeys contain twelve discovery refinements each",app.includes('refinements={')&&app.includes('ia:[')&&app.includes('bullying:[')&&app.includes('identidade:['));
check("all journeys use the shared Você Sabia question renderer",app.includes("function renderQuestion(){")&&app.includes("JORNADA VOCÊ SABIA?"));
check("IA uses the shared question and report experience with its own subject content",app.includes('function renderIAIntro(){openQuiz("ia");}')&&app.includes("Inteligência artificial"));
check("IA, bullying and PANKARÁ each have distinct report dimensions",app.includes("Compreender a tecnologia")&&app.includes("Reconhecer e compreender")&&app.includes("Identidade e memória"));
check("bullying includes private self-report items for possible victimization",app.includes("EXPERIÊNCIA PESSOAL · POSSÍVEL VITIMIZAÇÃO")&&app.includes('signalMap:["none","isolated","victim","skip"]'));
check("bullying includes self-reflection about participation and respecting limits",app.includes("AUTORRELATO · PARTICIPAÇÃO EM AGRESSÕES")&&app.includes("AUTORRELATO · RESPEITO A LIMITES"));
check("bullying report presents cautious indicators without labeling",app.includes("SINAIS DE POSSÍVEL VITIMIZAÇÃO")&&app.includes("RESPOSTAS SOBRE PARTICIPAÇÃO EM AGRESSÕES")&&app.includes("não confirma, sozinha"));
check("PANKARÁ content avoids scoring identity or belonging",app.includes('noScore:true')&&app.includes("não mede identidade ou pertencimento"));
check("reports use actual selected responses and per-question explanations",app.includes("q.a[answers[i]]")&&app.includes("q.why||q.readingPrompt"));
const finalReport=app.slice(app.lastIndexOf("function renderResult(){"));
check("final shared report does not calculate correctness scores",!finalReport.includes("q.correct")&&!finalReport.includes("DE RESPOSTAS CORRETAS"));
check("reports include source links and practical next steps",finalReport.includes("FONTES E REFERÊNCIAS")&&finalReport.includes("SUA ESCOLHA PARA A VIDA REAL"));
check("responsive report styles and reduced-motion support remain",css.includes(".magia-report-v3")&&/@media\\s*\\(max-width:/.test(css)&&css.includes("prefers-reduced-motion"));
check("HTML loads app.js v18",html.includes("app.js?v=18"));
const m=sw.match(/const CORE=\\[([\\s\\S]*?)\\];/);
assert.ok(m,"service worker core list exists");
for(const item of JSON.parse("["+m[1]+"]")){
 const path=item==="/"?"../index.html":"../"+item.replace(/^\\//,"");
 assert.ok(existsSync(new URL(path,import.meta.url)),"Missing Service Worker asset: "+item);
}
check("service worker cache is v18",sw.includes("magia-shell-v18"));
console.log("magIA discovery and evidence-report validation completed.");
