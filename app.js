const quizSets = {
  ia:{title:"Inteligência artificial nas escolas",category:"TECNOLOGIA",questions:[
    {q:"Quando uma ferramenta de IA apresenta uma resposta, qual atitude é mais responsável?",a:["Copiar a resposta sem conferir","Verificar as informações em fontes confiáveis","Considerar que a IA sempre está certa","Compartilhar imediatamente"],correct:1,why:"Sistemas de IA podem produzir informações incorretas. Conferir fontes, comparar dados e usar pensamento crítico é essencial."},
    {q:"Qual é uma forma adequada de usar IA em uma atividade escolar?",a:["Pedir explicações e depois desenvolver sua própria resposta","Entregar qualquer texto gerado como se fosse seu","Usar IA para evitar aprender o conteúdo","Não informar quando a ferramenta foi usada, mesmo se a escola exigir"],correct:0,why:"A IA pode apoiar a aprendizagem, mas a compreensão, a autoria e as regras definidas pela escola continuam importantes."},
    {q:"Por que dados pessoais não devem ser colocados indiscriminadamente em ferramentas de IA?",a:["Porque deixam a resposta mais lenta","Porque podem envolver riscos à privacidade e ao uso dos dados","Porque toda IA apaga tudo imediatamente","Porque dados pessoais melhoram qualquer resposta"],correct:1,why:"Antes de compartilhar informações, é importante entender como a plataforma coleta, armazena e utiliza dados."}]},
  bullying:{title:"Bullying: reconhecer e agir",category:"CONVIVÊNCIA",questions:[
    {q:"O que caracteriza o bullying?",a:["Qualquer desentendimento isolado","Intimidação ou agressão repetida, com desequilíbrio de poder","Uma brincadeira quando todos estão confortáveis","Uma opinião diferente"],correct:1,why:"A legislação brasileira caracteriza o bullying como intimidação sistemática, com violência física ou psicológica, intencional e repetitiva."},
    {q:"Quando alguém presencia bullying na escola, qual atitude ajuda?",a:["Filmar e divulgar","Incentivar para ver o que acontece","Procurar um adulto de confiança e apoiar a pessoa atingida","Fingir que não percebeu"],correct:2,why:"Buscar ajuda de um adulto responsável e acolher quem está sendo atingido são atitudes importantes. Não é necessário enfrentar a situação sozinho."},
    {q:"O bullying pode acontecer pela internet?",a:["Não, só presencialmente","Sim, também por mensagens, redes e publicações","Só se houver contato físico","Apenas entre adultos"],correct:1,why:"O cyberbullying é a intimidação sistemática praticada por meios digitais e também pode causar danos reais."}]},
  identidade:{title:"Identidade e autoconhecimento",category:"AUTOCONHECIMENTO",questions:[
    {q:"Quem tem o direito de definir como se identifica?",a:["Os colegas","A família ou a escola, sempre","A própria pessoa","Um teste de internet"],correct:2,why:"Identidade é pessoal. Nenhum quiz, colega ou instituição deve impor rótulos a alguém."},
    {q:"É possível ter dúvidas sobre sentimentos ou identidade?",a:["Sim. Cada pessoa tem seu tempo para compreender a si mesma","Não, todas as pessoas precisam ter respostas imediatas","Só durante uma idade específica","Isso significa que há algo errado"],correct:0,why:"Dúvidas e descobertas podem fazer parte da experiência humana. Não existe obrigação de escolher um rótulo ou compartilhar algo antes de se sentir confortável."},
    {q:"Qual atitude demonstra respeito à diversidade?",a:["Fazer piadas sobre diferenças","Pressionar alguém a se explicar","Respeitar limites, privacidade e a forma como cada pessoa se apresenta","Espalhar informações pessoais"],correct:2,why:"Respeito envolve escuta, privacidade, consentimento e não discriminação."}]}
};

// Conteúdo de apoio e fontes oficiais das trilhas que usam Magnetor.
quizSets.bullying.questions[0].fact="A legislação brasileira define o bullying como intimidação sistemática, com repetição e desequilíbrio de poder.";
quizSets.bullying.questions[1].fact="Pedir apoio a um adulto de confiança ajuda a escola a agir sem deixar a responsabilidade sobre quem presencia a situação.";
quizSets.bullying.questions[2].fact="A Lei nº 14.811/2024 passou a tratar especificamente da intimidação sistemática virtual (cyberbullying) na legislação brasileira.";
quizSets.bullying.sources=[
 {name:"Lei nº 13.185/2015 — Programa de Combate à Intimidação Sistemática",detail:"Texto oficial da lei brasileira que institui medidas de prevenção e combate ao bullying.",url:"https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13185.htm"},
 {name:"Lei nº 14.811/2024 — Proteção de crianças e adolescentes",detail:"Texto oficial com disposições sobre bullying e cyberbullying.",url:"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm"}
];
quizSets.identidade.questions[0].fact="O Estatuto da Criança e do Adolescente protege a identidade, a autonomia, os valores e as ideias de crianças e adolescentes.";
quizSets.identidade.questions[1].fact="Cada pessoa tem seu próprio tempo. Um quiz não pode determinar ou impor a identidade de ninguém.";
quizSets.identidade.questions[2].fact="Respeitar a diversidade também significa proteger a privacidade e não pressionar alguém a se explicar.";
quizSets.identidade.sources=[
 {name:"Estatuto da Criança e do Adolescente — Lei nº 8.069/1990",detail:"O artigo 17 protege a integridade moral, a identidade, a autonomia, os valores, as ideias e as crenças.",url:"https://www.planalto.gov.br/ccivil_03/leis/l8069.htm"}
];
let activeQuiz=null,questionIndex=0,answers=[],visitor={name:"",school:""};
const $=s=>document.querySelector(s);
const quizDialog=$("#quizDialog"),profileDialog=$("#profileDialog"),quizContent=$("#quizContent");
$("#year").textContent=new Date().getFullYear();

function mentorMarkup(mood, message, label){
 return '<div class="mentor-stage mentor-'+mood+'" role="status" aria-live="polite"><div class="mentor-orbit orbit-one"></div><div class="mentor-orbit orbit-two"></div><div class="mentor-aura"></div><div class="mentor-head"><svg viewBox="0 0 120 120" role="img" aria-label="Personagem holográfico da magIA"><defs><linearGradient id="mentorFace" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b7ffff"/><stop offset=".48" stop-color="#7f8dff"/><stop offset="1" stop-color="#b65bff"/></linearGradient></defs><path d="M26 55c0-25 14-39 34-39s34 14 34 39v13c0 21-15 37-34 37S26 89 26 68V55Z" fill="#17163b" stroke="url(#mentorFace)" stroke-width="3"/><path d="M31 48c11-2 20-10 25-21 10 12 22 18 34 18" fill="none" stroke="#aafaff" stroke-width="4" stroke-linecap="round"/><path class="mentor-eye" d="M42 63h10m16 0h10" stroke="#eaffff" stroke-width="6" stroke-linecap="round"/><path d="M53 78q7 7 14 0" fill="none" stroke="#8ffaff" stroke-width="3" stroke-linecap="round"/><path d="M18 61q-8 0-8 12t13 16m79-28q8 0 8 12t-13 16" fill="none" stroke="#8b70ff" stroke-width="4"/><path d="M60 7v8m-4-4h8" stroke="#b7ffff" stroke-width="2" stroke-linecap="round"/></svg><i class="mentor-spark">✦</i></div><div class="mentor-copy"><span class="mentor-label">'+label+'</span><b>'+message+'</b><span class="mentor-subtitle">MAGIA · NÚCLEO DE DESCOBERTAS</span></div><div class="mentor-signal"><i></i><i></i><i></i><i></i><i></i></div></div>';
}

function magnetorMarkup(state, message, label){
 const quizKey=Object.keys(quizSets).find(key=>quizSets[key]===activeQuiz);
 const mascot=quizKey==="bullying"?"/assets/mascot-bullying.gif":"/assets/mascot-identity.gif";
 const alt=quizKey==="bullying"?"Mascote animado da trilha de convivência": "Mascote animado da trilha de identidade";
 return '<div class="magnetor-guide magnetor-'+state+' mascot-guide mascot-'+quizKey+'" role="status" aria-live="polite"><div class="mascot-visual"><span class="mascot-halo"></span><img class="quiz-mascot-gif" src="'+mascot+'" alt="'+alt+'" width="180" height="180" loading="eager" decoding="async" fetchpriority="high" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="mascot-fallback" hidden aria-hidden="true">✦</span></div><div class="magnetor-guide-copy"><span class="magnetor-guide-label">'+label+'</span><strong>'+message+'</strong><small>MAGNETOR · JORNADA DE DESCOBERTAS</small></div><div class="magnetor-guide-signal" aria-hidden="true"><i></i><i></i><i></i></div></div>';
}
function renderQuestion(){
 const q=activeQuiz.questions[questionIndex],chosen=answers[questionIndex],total=activeQuiz.questions.length;
 const progress=Math.round((questionIndex+1)/total*100),isAnswered=chosen!==undefined,isCorrect=isAnswered&&chosen===q.correct;
 const feedback=isAnswered?'<div class="quiz-learning-note '+(isCorrect?'is-correct':'needs-review')+'"><b>'+(isCorrect?'✦ BOA DESCOBERTA':'✦ VAMOS APRENDER COM ISSO')+'</b><p>'+(isCorrect?'Você identificou a alternativa correta. ':'Sua escolha foi registrada. A resposta indicada é: <strong>'+q.a[q.correct]+'</strong>. ')+q.why+'</p></div>'+(q.fact?'<div class="quiz-fact"><b>✦ CURIOSIDADE</b><p>'+q.fact+'</p></div>':''):'';
 const options=q.a.map((answer,i)=>{
  const selected=chosen===i,correct=i===q.correct;
  const state=isAnswered?(correct?'answer-correct':(selected?'answer-incorrect':'answer-muted')):'';
  return '<button class="answer-option '+(selected?'selected ':'')+state+'" data-answer="'+i+'" aria-pressed="'+selected+'" '+(isAnswered?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span class="answer-text">'+answer+'</span><span class="answer-chevron">'+(isAnswered&&correct?'✓':(selected?'•':'＋'))+'</span></button>';
 }).join('');
 quizContent.innerHTML='<div class="quiz-experience quiz-shared-panel quiz-magnetor-experience quiz-flow-enter" data-question-index="'+questionIndex+'"><div class="quiz-experience-top"><div><span class="quiz-kicker">'+activeQuiz.category+' / CAMPO DE DESCOBERTAS</span><small>ETAPA '+String(questionIndex+1).padStart(2,'0')+' DE '+String(total).padStart(2,'0')+'</small></div><span class="quiz-live"><i></i> EM ANDAMENTO</span></div><div class="quiz-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+progress+'"><span style="width:'+progress+'%"></span></div><div class="quiz-experience-grid"><aside class="quiz-side-orb"><div class="quiz-orb magnetor-side-emblem"><span>M✦</span></div><b>JORNADA<br>MAGNETOR</b><small>APRENDER É DESCOBRIR</small><div class="quiz-side-line"></div><span class="quiz-side-count">'+String(questionIndex+1).padStart(2,'0')+' <i>/</i> '+String(total).padStart(2,'0')+'</span><div class="magnetor-side-caption">CURIOSIDADE<br>EM MOVIMENTO</div></aside><section class="quiz-main-panel">'+magnetorMarkup(isAnswered?'reacting':'thinking',isAnswered?(isCorrect?'Você encontrou o caminho certo!':'Toda resposta é uma oportunidade de compreender melhor.'):'Observe as opções e escolha com calma. A descoberta acontece passo a passo.','MAGNETOR · GUIA DA JORNADA')+'<div class="quiz-question-label"><span>✦ DESAFIO DA VEZ</span><span>ESCOLHA UMA RESPOSTA</span></div><h2 class="quiz-question quiz-question-stage" tabindex="-1">'+q.q+'</h2><p class="quiz-hint">Leia cada alternativa. Depois da escolha, você verá uma explicação para aprofundar o assunto.</p><div class="answer-list quiz-answer-stagger">'+options+'</div>'+feedback+'<div class="quiz-question-actions"><span>SEU PROGRESSO FICA NESTA EXPERIÊNCIA</span><button class="primary-button quiz-next" id="quizNext" '+(!isAnswered?'disabled':'')+'>'+(questionIndex===total-1?'Ver meu relatório':'Continuar')+' <span>→</span></button></div></section></div></div>';
 quizContent.querySelector(".quiz-question")?.focus();
 quizContent.querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>{if(answers[questionIndex]!==undefined)return;answers[questionIndex]=Number(button.dataset.answer);renderQuestion();}));
 $("#quizNext").addEventListener("click",()=>{if(answers[questionIndex]===undefined)return;if(questionIndex<total-1){questionIndex++;renderQuestion();}else renderResult();});
}
function renderResult(){
 const total=activeQuiz.questions.length;
 const score=activeQuiz.questions.reduce((sum,q,i)=>sum+(answers[i]===q.correct?1:0),0);
 const pct=Math.round(score/total*100);
 recordQuizResult(Object.keys(quizSets).find(key=>quizSets[key]===activeQuiz),score,total);
 const title=score===total?"Jornada brilhante!":score>=Math.ceil(total/2)?"Você avançou em suas descobertas!":"Toda descoberta começa com uma pergunta.";
 const sources=(activeQuiz.sources||[]).map(source=>'<a class="quiz-source-link" href="'+source.url+'" target="_blank" rel="noopener noreferrer"><span>↗</span><div><b>'+source.name+'</b><small>'+source.detail+'</small></div></a>').join('');
 const sourceSection=sources?'<section class="quiz-source-section"><div class="quiz-question-label"><span>✦ FONTES E PESQUISAS</span><span>REFERÊNCIAS OFICIAIS</span></div>'+sources+'</section>':'';
 const details=activeQuiz.questions.map((q,i)=>{
  const correct=answers[i]===q.correct;
  return '<article class="quiz-result-row '+(correct?'result-correct':'result-review')+'"><span class="quiz-result-mark">'+(correct?'✓':'↗')+'</span><div class="quiz-result-copy"><b>ETAPA '+String(i+1).padStart(2,'0')+' · '+(correct?'RESPOSTA CORRETA':'PONTO PARA REVISAR')+'</b><h3>'+q.q+'</h3><div class="quiz-review-answer"><small>SUA RESPOSTA</small><p>'+q.a[answers[i]]+'</p></div>'+(correct?'':'<div class="quiz-review-answer correct-answer"><small>RESPOSTA INDICADA</small><p>'+q.a[q.correct]+'</p></div>')+'<p class="quiz-result-explanation">'+q.why+'</p>'+(q.fact?'<div class="quiz-result-fact"><small>✦ CURIOSIDADE</small><p>'+q.fact+'</p></div>':'')+'</div></article>';
 }).join('');
 quizContent.innerHTML='<div class="quiz-experience quiz-result-experience quiz-magnetor-result"><div class="quiz-experience-top"><span class="quiz-kicker">RELATÓRIO DA SUA DESCOBERTA</span><span class="quiz-live"><i></i> JORNADA CONCLUÍDA</span></div><section class="quiz-result-hero">'+magnetorMarkup('celebrating','Você concluiu esta trilha. Leve as descobertas para além do quiz!','MAGNETOR · FIM DESTA JORNADA')+'<div class="quiz-result-score"><strong>'+score+'</strong><span>/ '+total+'</span><div><b>'+pct+'%</b><small>DE RESPOSTAS CORRETAS</small></div></div><div class="quiz-result-meter" role="progressbar" aria-label="Percentual de respostas corretas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><span style="width:'+pct+'%"></span></div><h2>'+title+'</h2><p>Este relatório resume somente as respostas desta atividade. Não define inteligência, personalidade ou capacidade.</p></section><section class="quiz-result-details"><div class="quiz-question-label"><span>✦ REVISÃO COMPLETA</span><span>'+total+' ETAPAS ANALISADAS</span></div>'+details+sourceSection+'<div class="quiz-learning-note magnetor-closing-note"><b>UMA ÚLTIMA DESCOBERTA</b><p>Conhecimento cresce quando fazemos perguntas, verificamos informações e respeitamos diferentes experiências. Continue curioso e compartilhe o que aprendeu com responsabilidade.</p></div><button class="primary-button quiz-next" id="quizAgain">Refazer jornada <span>↻</span></button><button class="skip-button" id="quizDone">Voltar para a página inicial</button></section></div>';
 const resultHeading=quizContent.querySelector(".quiz-result-hero h2");if(resultHeading){resultHeading.setAttribute("tabindex","-1");resultHeading.focus();}
 $("#quizAgain").addEventListener("click",()=>openQuiz(Object.keys(quizSets).find(key=>quizSets[key]===activeQuiz)));
 $("#quizDone").addEventListener("click",()=>quizDialog.close());
}
document.querySelectorAll("[data-quiz]").forEach(el=>el.addEventListener("click",event=>{event.stopPropagation();openQuiz(el.dataset.quiz);}));
$("#quizClose").addEventListener("click",()=>quizDialog.close());
$("#profileOpen").addEventListener("click",()=>profileDialog.showModal());
$("#saveProfile").addEventListener("click",()=>{
 visitor.name=$("#visitorName").value.trim();
 visitor.school=$("#visitorSchool").value.trim();
 profileDialog.close();
 const profileButton=$("#profileOpen");
 const dot=document.createElement("span");
 dot.className="profile-dot";
 const label=document.createElement("span");
 label.textContent=visitor.name?("Olá, "+visitor.name):"Começar";
 const arrow=document.createElement("span");
 arrow.setAttribute("aria-hidden","true");
 arrow.textContent="↗";
 profileButton.replaceChildren(dot,label,arrow);
 document.querySelector("#explorar").scrollIntoView({behavior:"smooth"});
});
$("#skipProfile").addEventListener("click",()=>{profileDialog.close();document.querySelector("#explorar").scrollIntoView({behavior:"smooth"})});
/* Adaptive device intelligence: layout follows the actual viewport and input capabilities. */
(function initMagiaAdaptiveViewport(){
 const root=document.documentElement;
 const coarse=window.matchMedia("(pointer: coarse)");
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
 let frame=0;
 function update(){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   const viewport=window.visualViewport;
   const width=Math.round(viewport?.width||window.innerWidth);
   const height=Math.round(viewport?.height||window.innerHeight);
   const layout=width<=640?"mobile":width<=1024?"tablet":"desktop";
   root.dataset.layout=layout;
   root.dataset.input=coarse.matches?"touch":"pointer";
   root.dataset.motion=reduced.matches?"reduced":"full";
   root.style.setProperty("--magia-vh",Math.max(1,height)*0.01+"px");
   root.style.setProperty("--magia-vw",Math.max(1,width)*0.01+"px");
  });
 }
 update();
 window.addEventListener("resize",update,{passive:true});
 window.addEventListener("orientationchange",update,{passive:true});
 window.visualViewport?.addEventListener("resize",update,{passive:true});
 coarse.addEventListener?.("change",update);
 reduced.addEventListener?.("change",update);
})();

if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));

/* IA DISCOVERY EXPERIENCE — fullscreen guided quiz */
const iaQuestions = [
 {topic:"COMO FUNCIONA",story:"A gente ouve tanto falar em inteligência artificial que às vezes parece que ela pensa igual a gente. Mas calma: a história é um pouco diferente.",q:"Quando uma IA generativa escreve uma resposta, o que ela está fazendo?",a:["Pensando e entendendo o mundo exatamente como uma pessoa","Gerando conteúdo a partir de padrões aprendidos nos dados","Consultando sempre uma enciclopédia perfeita","Lendo a mente de quem fez a pergunta"],c:1,why:"Modelos generativos identificam padrões nos dados e produzem respostas prováveis. Isso não é o mesmo que compreender o mundo ou ter experiências humanas.",fact:"Uma resposta bem escrita pode soar convincente sem estar correta. Aparência de certeza não é prova."},
 {topic:"PENSAMENTO CRÍTICO",story:"Agora imagina: a IA respondeu com data, nome e explicação, tudo com muita confiança. Só que… e se estiver errado?",q:"O que fazer antes de usar essa resposta em um trabalho?",a:["Aceitar porque parece profissional","Pedir para a própria IA confirmar e encerrar a pesquisa","Conferir em fontes confiáveis e comparar as informações","Compartilhar antes que alguém publique primeiro"],c:2,why:"Sistemas de IA podem inventar ou misturar informações. Conferir em fontes independentes é essencial, principalmente em trabalhos escolares.",fact:"Esse tipo de erro é frequentemente chamado de alucinação da IA: uma resposta fabricada ou incorreta apresentada como se fosse verdadeira."},
 {topic:"APRENDIZAGEM",story:"E se a IA fosse uma parceira de estudos? Pode ser útil — desde que você continue no comando da própria aprendizagem.",q:"Qual uso ajuda mais a aprender um assunto difícil?",a:["Pedir uma explicação em etapas, tirar dúvidas e depois escrever com suas próprias palavras","Pedir o trabalho completo e entregar sem ler","Solicitar respostas para todas as provas","Copiar o primeiro texto que aparecer"],c:0,why:"A IA pode apoiar a aprendizagem explicando conceitos, sugerindo exemplos e organizando ideias. A compreensão e a autoria continuam dependendo do estudante.",fact:"A ferramenta pode ajudar no caminho, mas não deve substituir o percurso de aprendizagem."},
 {topic:"VIESES E JUSTIÇA",story:"Tecnologia é feita por pessoas e aprende com dados produzidos por pessoas. E isso pode influenciar as respostas.",q:"Se uma IA reproduz estereótipos sobre um grupo de pessoas, o que isso pode revelar?",a:["Que a IA conhece pessoalmente esse grupo","Que respostas de IA nunca podem ser comparadas","Que dados e escolhas de desenvolvimento podem reproduzir vieses","Que o grupo merece ser representado assim"],c:2,why:"Sistemas podem refletir desequilíbrios e estereótipos presentes nos dados ou nas decisões de desenvolvimento. É importante questionar quem foi representado e quem pode ter sido prejudicado.",fact:"Tecnologia não nasce fora da sociedade: escolhas humanas e dados históricos influenciam os sistemas."},
 {topic:"PRIVACIDADE",story:"Pausa para uma dica de segurança: antes de contar qualquer coisa para uma ferramenta, vale pensar no que você está compartilhando.",q:"Um chatbot pede seu endereço, senha ou informações pessoais para responder a uma dúvida escolar. O que fazer?",a:["Enviar tudo para receber uma resposta melhor","Evitar compartilhar dados pessoais e verificar as regras da plataforma com um adulto de confiança","Mandar os dados de um colega no lugar dos seus","Publicar as informações para facilitar o acesso"],c:1,why:"Informações pessoais podem ser coletadas, armazenadas ou utilizadas conforme as regras da plataforma. Compartilhe apenas o necessário e nunca forneça senhas.",fact:"Privacidade também faz parte da educação digital. Se você não sabe como um dado será usado, não precisa fornecê-lo."},
 {topic:"CONTEÚDO DIGITAL",story:"Hoje existem ferramentas capazes de criar imagens, vozes e vídeos. Então, como separar evidência de aparência?",q:"Você recebe um áudio de uma pessoa conhecida dizendo algo estranho. O que vale fazer?",a:["Acreditar imediatamente porque o áudio parece real","Repassar para todo mundo descobrir","Verificar a origem por outro canal confiável antes de concluir ou compartilhar","Assumir que todo áudio da internet é falso"],c:2,why:"Ferramentas podem gerar ou alterar áudio, imagem e vídeo. Um conteúdo isolado não basta para confirmar que algo aconteceu; procure a origem e outras evidências.",fact:"A pergunta importante não é só 'parece verdadeiro?', mas também 'de onde veio e quem consegue confirmar?'."},
 {topic:"RESPONSABILIDADE",story:"Uma tecnologia pode ajudar muito, mas será que ela deve tomar todas as decisões por nós?",q:"Na sala de aula, quem deve continuar responsável por avaliar o aprendizado e tomar decisões importantes?",a:["Apenas o sistema de IA","Pessoas — estudantes e educadores — usando tecnologia com critérios e responsabilidade","Um algoritmo sem explicação","A primeira resposta automática"],c:1,why:"A IA pode apoiar atividades, mas não deve retirar das pessoas a responsabilidade, o diálogo e o julgamento humano em decisões educacionais.",fact:"A UNESCO defende uma abordagem centrada nas pessoas, com atenção à autonomia, à ética e à proteção dos estudantes."},
 {topic:"USO CONSCIENTE",story:"Última etapa! Vamos fechar a investigação com uma situação prática que junta tudo o que você descobriu.",q:"Qual é um bom jeito de pedir ajuda a uma IA para estudar sem abrir mão do seu próprio pensamento?",a:["Dar contexto da matéria, pedir uma explicação e perguntas para testar o que entendeu — sem expor dados pessoais","Pedir que decida o que você deve pensar","Mandar sua senha e todos os arquivos da escola","Pedir uma resposta pronta e não conferir nada"],c:0,why:"Um pedido claro e contextualizado pode tornar a resposta mais útil. Depois, avalie o conteúdo, confira fontes e formule suas próprias conclusões.",fact:"Usar IA com responsabilidade combina curiosidade, pensamento crítico, proteção de dados e participação humana."}
];
const iaSources = [
 {name:"UNESCO — Guia sobre IA generativa na educação e pesquisa (2023)",detail:"Recomenda proteção de dados, validação ética e uma abordagem centrada nas pessoas.",url:"https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research"},
 {name:"UNESCO — Referencial de competências em IA para estudantes (2024)",detail:"12 competências em quatro dimensões: visão centrada no ser humano, ética, técnicas e aplicações, e concepção de sistemas.",url:"https://www.unesco.org/en/articles/ai-competency-framework-students"},
 {name:"Stanford HAI — AI Index 2025: Educação",detail:"Nos EUA, 81% dos professores de ciência da computação consultados concordaram que IA deve integrar a formação básica em computação; menos da metade se sentia preparada para ensiná-la.",url:"https://hai.stanford.edu/ai-index/2025-ai-index-report/education"}
];
function renderFeaturedCuriosities(){
 const host=$("#curiosityGrid");if(!host)return;
 const items=[
  {theme:"INTELIGÊNCIA ARTIFICIAL",title:"Confiança não é comprovação",text:iaQuestions[1].fact,source:"UNESCO · Guia de IA na educação",url:iaSources[0].url,mark:"✳"},
  {theme:"BULLYING E CONVIVÊNCIA",title:"O ambiente digital também importa",text:quizSets.bullying.questions[2].fact,source:"Lei nº 14.811/2024",url:"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",mark:"◎"},
  {theme:"IDENTIDADE E RESPEITO",title:"Identidade é um direito",text:quizSets.identidade.questions[0].fact,source:"Estatuto da Criança e do Adolescente",url:"https://www.planalto.gov.br/ccivil_03/leis/l8069.htm",mark:"✦"}
 ];
 host.innerHTML=items.map(item=>'<article class="curiosity-card"><div class="curiosity-card-top"><span>'+item.theme+'</span><i>'+item.mark+'</i></div><h3>'+item.title+'</h3><p>'+item.text+'</p><a href="'+item.url+'" target="_blank" rel="noopener noreferrer">FONTE: '+item.source+' ↗</a></article>').join("");
}
renderFeaturedCuriosities();
const LEARNING_STATS_KEY="magia-learning-stats-v1";
const statTracks=$("#statTracks"),statQuestions=$("#statQuestions");
function readLearningStats(){
 const empty={ia:{count:0,correct:0,questions:0,best:0},bullying:{count:0,correct:0,questions:0,best:0},identidade:{count:0,correct:0,questions:0,best:0}};
 try{
  const raw=JSON.parse(localStorage.getItem(LEARNING_STATS_KEY)||"{}");
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return empty;
  const clean={};
  const safeCount=value=>Number.isFinite(Number(value))?Math.min(1000000000,Math.max(0,Math.floor(Number(value)))):0;
  ["ia","bullying","identidade"].forEach(key=>{
   const item=raw[key]&&typeof raw[key]==="object"?raw[key]:{};
   const questions=safeCount(item.questions);
   clean[key]={count:safeCount(item.count),correct:Math.min(questions,safeCount(item.correct)),questions,best:Math.min(100,safeCount(item.best))};
  });
  return clean;
 }catch{return empty;}
}
function renderLearningStats(){
 const host=$("#learningStatsGrid");if(!host)return;
 const stats=readLearningStats(),labels={ia:"Inteligência artificial",bullying:"Bullying e convivência",identidade:"Identidade e respeito"};
 const items=Object.keys(labels).map(key=>({key,label:labels[key],...stats[key]}));
 const attempts=items.reduce((sum,item)=>sum+item.count,0);
 const completed=items.filter(item=>item.count>0).length;
 const correct=items.reduce((sum,item)=>sum+item.correct,0);
 const questions=items.reduce((sum,item)=>sum+item.questions,0);
 const average=questions?Math.round(correct/questions*100):null;
 const completedEl=$("#learningCompleted"),attemptsEl=$("#learningAttempts"),averageEl=$("#learningAverage");
 if(completedEl)completedEl.textContent=String(completed).padStart(2,"0");
 if(attemptsEl)attemptsEl.textContent=String(attempts).padStart(2,"0");
 if(averageEl)averageEl.textContent=average===null?"—":average+"%";
 host.innerHTML=items.map(item=>{
  const rate=item.questions?Math.round(item.correct/item.questions*100):0;
  return '<article class="learning-stat-row"><div class="learning-stat-top"><div><span class="learning-stat-dot '+item.key+'"></span><b>'+item.label+'</b></div><small>'+item.count+' '+(item.count===1?"jornada":"jornadas")+'</small></div><div class="learning-stat-track" role="progressbar" aria-label="Aproveitamento: '+item.label+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+rate+'"><span style="width:'+rate+'%"></span></div><div class="learning-stat-bottom"><span>'+(item.questions?rate+"% de acertos":"Ainda não iniciado")+'</span><span>'+(item.count?"Melhor resultado: "+item.best+"%":"Comece quando quiser")+'</span></div></article>';
 }).join("");
}
function recordQuizResult(key,score,total){
 const stats=readLearningStats(),item=stats[key];
 if(!item||!Number.isFinite(score)||!Number.isFinite(total)||total<=0)return;
 item.count++;item.correct+=score;item.questions+=total;item.best=Math.max(item.best,Math.round(score/total*100));
 try{localStorage.setItem(LEARNING_STATS_KEY,JSON.stringify(stats));}catch{}
 renderLearningStats();
}
if(statTracks)statTracks.textContent=String(1+Object.keys(quizSets).filter(key=>key!=="ia").length).padStart(2,"0");
if(statQuestions)statQuestions.textContent=String(iaQuestions.length+quizSets.bullying.questions.length+quizSets.identidade.questions.length);
renderLearningStats();
const clearLearningStats=$("#clearLearningStats");
if(clearLearningStats)clearLearningStats.addEventListener("click",()=>{try{localStorage.removeItem(LEARNING_STATS_KEY);}catch{}renderLearningStats();});

let iaStep=0,iaAnswers=[];
function openQuiz(id){
 activeQuiz=quizSets[id];if(!activeQuiz)return;
 questionIndex=0;answers=[];
 const isFullscreen=false;
 quizDialog.classList.toggle("is-fullscreen",isFullscreen);
 if(isFullscreen){iaStep=0;iaAnswers=[];renderIAIntro();}
 else renderQuestion();
 if(!quizDialog.open)quizDialog.showModal();
 const initialHeading=quizContent.querySelector(".quiz-question, .ia-cosmos-copy h1");
 if(initialHeading){initialHeading.setAttribute("tabindex","-1");initialHeading.focus();}
}
quizDialog.addEventListener("close",()=>quizDialog.classList.remove("is-fullscreen"));
function iaClose(){quizDialog.close();}
function iaHologramMarkup(state,caption){
 return '<div class="ia-hologram ia-hologram-'+state+'" role="img" aria-label="Cérebro holográfico da magIA: '+caption+'"><div class="ia-holo-grid"></div><div class="ia-holo-orbit ia-holo-orbit-a"></div><div class="ia-holo-orbit ia-holo-orbit-b"></div><div class="ia-holo-core"><svg viewBox="0 0 320 250" aria-hidden="true"><defs><linearGradient id="brainGlow" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9ffcff"/><stop offset=".48" stop-color="#7c8cff"/><stop offset="1" stop-color="#d18bff"/></linearGradient><filter id="brainBlur"><feGaussianBlur stdDeviation="5"/></filter></defs><g fill="none" stroke="url(#brainGlow)" stroke-linecap="round" stroke-linejoin="round"><path d="M157 42c-22-27-62-14-65 15-26-5-45 17-36 41-25 16-22 52 2 64-9 29 12 53 40 49 11 25 42 27 59 8V42Z" stroke-width="4"/><path d="M163 42c22-27 62-14 65 15 26-5 45 17 36 41 25 16 22 52-2 64 9 29-12 53-40 49-11 25-42 27-59 8V42Z" stroke-width="4"/><path d="M157 42v177M91 76q31 2 31 31t-28 33m-31-42q26-3 35 19m-38 36q34-13 45 19m-25 22q20-22 39-9m81-109q-31 2-31 31t28 33m31-42q-26-3-35 19m38 36q-34-13-45 19m25 22q-20-22-39-9" stroke-width="3"/><path d="M105 58l17 17 25-7 10 18m55-28-17 17-25-7-10 18M76 119l22 8 4 24-17 16m159-48-22 8-4 24 17 16M112 197l20-16 25 10m51 6-20-16-25 10" stroke-width="2" opacity=".85"/><g fill="#c8ffff" stroke="none"><circle cx="105" cy="58" r="4"/><circle cx="147" cy="88" r="4"/><circle cx="215" cy="58" r="4"/><circle cx="173" cy="88" r="4"/><circle cx="76" cy="119" r="4"/><circle cx="244" cy="119" r="4"/><circle cx="112" cy="197" r="4"/><circle cx="208" cy="197" r="4"/><circle cx="157" cy="42" r="4"/></g></g><path d="M65 224q95 33 190 0" fill="none" stroke="#65eaff" stroke-width="2" opacity=".7"/></svg><div class="ia-brain-pulse"></div></div><div class="ia-holo-hands"><span></span><span></span></div><div class="ia-holo-caption"><i></i>'+caption+'</div><span class="ia-holo-node node-one">NEURAL LINK <b>●</b></span><span class="ia-holo-node node-two">MAGIA CORE <b>✧</b></span></div>';
}
function renderIAIntro(){
 const brain=iaHologramMarkup('curious','SISTEMA DESPERTO · PRONTO PARA EXPLORAR');
 quizContent.innerHTML='<div class="ia-app quiz-shared-panel ia-redesigned ia-cosmos"><header class="ia-topline"><div class="ia-brand"><span class="ia-brand-symbol">m✳</span><span>magIA <small>LABORATÓRIO DE DESCOBERTAS</small></span></div><div class="ia-top-status"><i></i> SISTEMA ONLINE</div><button class="ia-close" id="iaClose" aria-label="Fechar">×</button></header><div class="ia-cosmos-hero"><section class="ia-cosmos-copy"><div class="ia-eyebrow">✦ DOSSIÊ DE DESCOBERTA · 001</div><div class="ia-live-label"><i></i> EXPERIÊNCIA INTERATIVA</div><span class="ia-intro-overline">TECNOLOGIA · EDUCAÇÃO · FUTURO</span><h1>Explore o universo da <em>inteligência artificial.</em></h1><p class="ia-narrator">A IA já participa de conversas, pesquisas e descobertas. Mas como ela funciona? Quando podemos confiar? E como usar essa tecnologia sem deixar de pensar por conta própria?</p><div class="ia-intro-actions"><button class="ia-primary" id="iaStart">INICIAR INVESTIGAÇÃO <span>→</span></button><span class="ia-privacy-note">Sem cadastro · Suas respostas ficam nesta sessão</span></div><div class="ia-intro-bottom"><span>08 ETAPAS DE DESCOBERTA</span><span>APRENDER · QUESTIONAR · EXPLORAR</span></div></section><section class="ia-cosmos-visual">'+brain+'<div class="ia-cosmos-chip chip-a"><i>✧</i><span><b>APRENDIZADO</b><small>Padrões e possibilidades</small></span></div><div class="ia-cosmos-chip chip-b"><i>⌘</i><span><b>PENSAMENTO CRÍTICO</b><small>Curiosidade em primeiro lugar</small></span></div><div class="ia-cosmos-orb"></div></section></div><div class="ia-cosmos-footer"><span>MAGIA / INTELIGÊNCIA ARTIFICIAL</span><span>UMA JORNADA DE DESCOBERTA</span></div></div>';
 $("#iaClose").addEventListener("click",iaClose);
 $("#iaStart").addEventListener("click",()=>{iaStep=0;iaAnswers=[];renderIAQuestion();});
}
function renderIAQuestion(){
 const q=iaQuestions[iaStep],chosen=iaAnswers[iaStep],letters=["A","B","C","D"];
 const topics=["COMO FUNCIONA","PENSAMENTO CRÍTICO","APRENDIZAGEM","VIESES E JUSTIÇA","PRIVACIDADE","CONTEÚDO DIGITAL","RESPONSABILIDADE","USO CONSCIENTE"];
 const pct=Math.round((iaStep+1)/iaQuestions.length*100);
 const state=chosen===undefined?'listening':(chosen===q.c?'celebrating':'thinking');
 const status=chosen===undefined?'ESTOU OUVINDO':'RESPOSTA ANALISADA';
 const mentor=mentorMarkup(state,chosen===undefined?'Pense com calma. Não existe pressa para descobrir.':(chosen===q.c?'Boa descoberta! Vamos entender o que torna essa escolha importante.':'Interessante! Errar também faz parte de investigar. Vamos descobrir o motivo.'),'magIA · COMPANHEIRA DE INVESTIGAÇÃO');
 const brain=iaHologramMarkup(chosen===undefined?'listening':(chosen===q.c?'celebrating':'thinking'),status);
 quizContent.innerHTML='<div class="ia-app quiz-shared-panel ia-redesigned ia-cosmos ia-question-screen quiz-flow-enter"><header class="ia-topline"><div class="ia-brand"><span class="ia-brand-symbol">m✳</span><span>magIA <small>INVESTIGAÇÃO · INTELIGÊNCIA ARTIFICIAL</small></span></div><div class="ia-top-status"><i></i> SESSÃO ATIVA</div><button class="ia-close" id="iaClose" aria-label="Fechar">×</button></header><div class="ia-progress-head"><span>DOSSIÊ 001 · '+topics[iaStep]+'</span><span>ETAPA '+String(iaStep+1).padStart(2,"0")+' / 08</span></div><div class="ia-progress-track" role="progressbar" aria-label="Progresso da investigação de IA" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><span style="width:'+pct+'%"></span></div><div class="ia-question-cosmos-grid"><aside class="ia-question-companion"><div class="ia-companion-heading"><span>NÚCLEO magIA</span><i></i> '+status+'</div>'+brain+'<div class="ia-companion-message">'+(chosen===undefined?'Estou acompanhando seu raciocínio.':'Vamos aprender com essa escolha.')+'</div>'+mentor+'<div class="ia-companion-meta"><span>CONEXÃO NEURAL</span><b>'+String(iaStep+1).padStart(2,"0")+' / 08</b></div></aside><section class="ia-question-main"><div class="ia-narrator-tag">✦ CONTEXTO DA DESCOBERTA</div><p class="ia-narrator ia-short">'+q.story+'</p><div class="ia-question-card"><div class="ia-question-index">QUESTÃO '+String(iaStep+1).padStart(2,"0")+' · ESCOLHA UMA RESPOSTA</div><h1 tabindex="-1">'+q.q+'</h1><div class="ia-answer-list quiz-answer-stagger">'+q.a.map((answer,i)=>'<button class="ia-answer '+(chosen===i?"is-selected":"")+'" data-ia-answer="'+i+'" '+(chosen!==undefined?"disabled":"")+'><span class="ia-answer-letter">'+letters[i]+'</span><span>'+answer+'</span><span class="ia-answer-mark">'+(chosen===i?"✓":"＋")+'</span></button>').join("")+'</div>'+(chosen===undefined?"":'<div class="ia-feedback '+(chosen===q.c?"feedback-good":"feedback-learn")+'"><div class="ia-feedback-title">'+(chosen===q.c?"✓ CONEXÃO REALIZADA":"✦ NOVA DESCOBERTA")+'</div><p>'+q.why+'</p><div class="ia-fact"><b>VOCÊ SABIA?</b> '+q.fact+'</div></div>')+'<div class="ia-question-footer"><span>RESPOSTA '+(chosen===undefined?'AINDA NÃO REGISTRADA':'REGISTRADA')+'</span><button class="ia-primary" id="iaNext" '+(chosen===undefined?"disabled":"")+'>'+(iaStep===iaQuestions.length-1?"VER MEU RELATÓRIO":"PRÓXIMA DESCOBERTA")+' <span>→</span></button></div></div></section></div></div>';
 $("#iaClose").addEventListener("click",iaClose);
 quizContent.querySelector(".ia-question-main h1")?.focus();
 quizContent.querySelectorAll("[data-ia-answer]").forEach(btn=>btn.addEventListener("click",()=>{iaAnswers[iaStep]=Number(btn.dataset.iaAnswer);renderIAQuestion();}));
 $("#iaNext").addEventListener("click",()=>{if(iaAnswers[iaStep]===undefined)return;if(iaStep<iaQuestions.length-1){iaStep++;renderIAQuestion();}else renderIAResult();});
}
function renderIAResult(){
 const total=iaQuestions.length,score=iaQuestions.reduce((n,q,i)=>n+(iaAnswers[i]===q.c?1:0),0),pct=Math.round(score/total*100);
 recordQuizResult("ia",score,total);
 const label=score>=Math.ceil(total*.875)?"OLHAR CRÍTICO EM AÇÃO":score>=Math.ceil(total*.625)?"CURIOSIDADE BEM DIRECIONADA":"PRIMEIRAS DESCOBERTAS";
 const msg=score>=7?"Você identificou pontos essenciais para usar IA com responsabilidade. Continue conferindo, questionando e aprendendo.":score>=5?"Você já reconhece várias escolhas importantes. Revise os pontos abaixo e siga explorando.":"Tudo certo: aprender é justamente descobrir o que ainda não sabíamos. Veja o que cada etapa ensinou e leve essas ideias para a escola.";
 const rows=iaQuestions.map((q,i)=>{const correct=iaAnswers[i]===q.c;const picked=q.a[iaAnswers[i]]??"Resposta não registrada";return '<div class="ia-report-row"><span class="'+(correct?"row-ok":"row-review")+'">'+(correct?"✓":"↗")+'</span><div class="ia-report-row-content"><b>ETAPA '+String(i+1).padStart(2,"0")+' · '+q.topic+'</b><div class="ia-review-answer"><small>SUA RESPOSTA</small><span class="'+(correct?"answer-is-correct":"answer-needs-review")+'">'+picked+'</span></div>'+(correct?'':'<div class="ia-review-answer"><small>RESPOSTA INDICADA</small><span class="answer-is-correct">'+q.a[q.c]+'</span></div>')+'<p>'+q.why+'</p></div></div>';}).join("");
 const resultBrain=iaHologramMarkup('celebrating','INVESTIGAÇÃO CONCLUÍDA · DESCOBERTAS ATIVADAS');
 const sources=iaSources.map(s=>'<a class="ia-source" href="'+s.url+'" target="_blank" rel="noopener noreferrer"><span class="ia-source-icon">↗</span><span><b>'+s.name+'</b><small>'+s.detail+'</small></span></a>').join("");
 quizContent.innerHTML='<div class="ia-app quiz-shared-panel ia-report-app ia-redesigned"><header class="ia-topline"><div class="ia-brand"><span class="ia-brand-symbol">m✳</span><span>magIA <small>RELATÓRIO DE DESCOBERTA</small></span></div><div class="ia-top-status"><i></i> RELATÓRIO CONCLUÍDO</div><button class="ia-close" id="iaClose" aria-label="Fechar relatório">×</button></header><div class="ia-report-wrap">'+resultBrain+mentorMarkup('celebrating','Investigação concluída! Vamos olhar suas descobertas.','MAGIA · ORGULHOSA DA SUA CURIOSIDADE')+'<div class="ia-report-head"><div><div class="ia-eyebrow">DOSSIÊ 001 · RESULTADO DA INVESTIGAÇÃO</div><h1>Sua descoberta<br><span>está registrada.</span></h1><p>Você chegou ao fim da investigação. Agora, veja o que descobriu pelo caminho.</p></div><div class="ia-report-stamp">MAGIA<br><b>CONCLUÍDO</b><small>EDUCAÇÃO · 001</small></div></div><section class="ia-score-card"><div class="ia-score-number"><strong>'+score+'</strong><span>/'+total+'</span></div><div class="ia-score-copy"><span>SEU RESULTADO</span><h2>'+label+'</h2><p>'+msg+'</p></div><div class="ia-score-meter"><div class="ia-score-ring" style="--score:'+pct*3.6+'deg"><span>'+pct+'%</span></div><small>DE RESPOSTAS<br>CORRETAS</small></div></section><section class="ia-report-section"><div class="ia-section-heading"><span>01 / RESUMO DA JORNADA</span><b>O QUE VOCÊ LEVA DAQUI</b></div><div class="ia-report-rows">'+rows+'</div></section><section class="ia-awareness"><div class="ia-awareness-icon">✳</div><div><div class="ia-section-heading"><span>02 / MENSAGEM DA magIA</span></div><h2>A tecnologia pode responder rápido. <span>O pensamento crítico continua sendo seu.</span></h2><p>Use a IA para explorar ideias, não para desligar sua curiosidade. Confira informações, proteja seus dados, respeite as pessoas e converse com seus professores sobre como usar essas ferramentas nas atividades. O futuro da educação não precisa escolher entre pessoas e tecnologia: precisa colocar as pessoas no centro.</p></div></section><section class="ia-report-section"><div class="ia-section-heading"><span>03 / BASE DE CONHECIMENTO</span><b>FONTES E PESQUISAS</b></div><p class="ia-sources-intro">As referências abaixo sustentam os conceitos desta experiência. O dado de Stanford refere-se a professores de ciência da computação nos Estados Unidos; não representa todos os professores ou estudantes do mundo.</p><div class="ia-sources">'+sources+'</div></section><div class="ia-report-disclaimer">Este quiz é uma atividade educativa. A pontuação representa apenas suas respostas nesta experiência: não mede inteligência, capacidade, personalidade ou desempenho escolar. Suas respostas não são enviadas nem armazenadas em um servidor.</div><div class="ia-report-actions"><button class="ia-primary" id="iaRestart">REFAZER INVESTIGAÇÃO <span>↻</span></button><button class="ia-secondary" id="iaFinish">VOLTAR À magIA <span>↗</span></button></div><div class="ia-report-footer"><span>MAGIA · CONHECIMENTO QUE TRANSFORMA</span><span>FIM DO DOSSIÊ 001</span></div></div></div>';
 const reportHeading=quizContent.querySelector(".ia-report-head h1");if(reportHeading){reportHeading.setAttribute("tabindex","-1");reportHeading.focus();}
 $("#iaClose").addEventListener("click",iaClose);
 $("#iaRestart").addEventListener("click",()=>{iaStep=0;iaAnswers=[];renderIAIntro();});
 $("#iaFinish").addEventListener("click",iaClose);
}