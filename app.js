"use strict";
/* LearnBridge public edition.
   No API keys, no accounts, no tracking. Progress is stored only in the
   student's own browser (localStorage). Explanations in this standalone
   edition are generated locally as a simple study scaffold; the hosted
   LearnBridge app uses an AI language model for full explanations. */

const LANGUAGES = [
  "Roman Urdu","Urdu","Hindi","Bengali","Punjabi","Pashto","Sindhi","Arabic",
  "Persian","Turkish","Spanish","French","Portuguese","Indonesian","Malay",
  "Swahili","Hausa","Yoruba","Amharic","Nepali","Sinhala","Tamil","Telugu",
  "Marathi","Gujarati","Vietnamese","Thai","Filipino","Russian","Ukrainian",
  "German","Italian","Chinese","Japanese","Korean","English","Balochi",
  "Saraiki","Kashmiri","Dari","Uzbek","Kazakh","Azerbaijani","Somali","Igbo",
  "Burmese","Khmer"
]; // 47 languages

const QUIZ = [
  {q:"What pulls objects towards the Earth?", options:["Magnetism","Gravity","Friction","Light"], answer:1, why:"Gravity is the pull of the Earth on objects."},
  {q:"What is 15% of 200?", options:["20","25","30","35"], answer:2, why:"200 x 15/100 = 30."},
  {q:"Which gas do plants take in for photosynthesis?", options:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], answer:2, why:"Plants use carbon dioxide, water and sunlight to make food."},
  {q:"Past tense of 'go' is:", options:["Goed","Went","Gone to","Going"], answer:1, why:"Go -> went (past), gone (past participle)."},
  {q:"Water is made of hydrogen and:", options:["Carbon","Oxygen","Nitrogen","Helium"], answer:1, why:"H2O = two hydrogen atoms and one oxygen atom."}
];

const CARDS = [
  {front:"Gravity kya hai?", back:"Gravity woh khinchav hai jo Zameen har cheez ko apni taraf kheenchti hai."},
  {front:"Photosynthesis", back:"Plants sunlight, water aur carbon dioxide se apna khana banate hain aur oxygen chhortay hain."},
  {front:"Percentage formula", back:"Percentage = (part / whole) x 100"},
  {front:"Daily English word: brave", back:"Brave = bahadur. Example: She is brave."},
  {front:"Newton's first law", back:"An object stays at rest or keeps moving unless a force acts on it."}
];

const $ = (id) => document.getElementById(id);
const store = {
  get(key, fallback){ try{ const v = localStorage.getItem("learnbridge:"+key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  set(key, value){ try{ localStorage.setItem("learnbridge:"+key, JSON.stringify(value)); }catch(e){} }
};
let progress = store.get("progress", {explained:0, notes:0, quizRight:0, quizTotal:0, knownCards:0, studyMinutes:0});
function saveProgress(){ store.set("progress", progress); renderProgress(); }

function speak(text){
  if(!("speechSynthesis" in window)){ alert("Listen is not available in this browser."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92;
  speechSynthesis.speak(u);
}

function initLanguages(){
  const sel = $("language");
  LANGUAGES.forEach((name)=>{ const o=document.createElement("option"); o.value=name; o.textContent=name; sel.appendChild(o); });
  sel.value = store.get("language","Roman Urdu");
  $("langCount").textContent = LANGUAGES.length + " languages available. Pick yours — every subject, explained simply.";
  sel.addEventListener("change", ()=> store.set("language", sel.value));
}

function explain(){
  const lang = $("language").value, subject = $("subject").value;
  const q = $("question").value.trim() || "Gravity kya hai?";
  $("answer").textContent =
`Subject: ${subject}
Language: ${lang}
Question: ${q}

Simple meaning:
Pehle sawal ke mushkil alfaaz ko asaan alfaaz mein samjho. "${q}" ka matlab hai: is topic ki bunyaadi baat kya hai, aur ye hamari roz ki zindagi mein kahan nazar aati hai?

Step by step:
1. Definition yaad karo — ek chhoti si line mein.
2. Ek roz-marra ki misaal socho.
3. Formula ya main points likho (agar hon).
4. Khud se ek chhota sa sawal hal karo.

Example answer shape:
- Definition: ...
- Example: ...
- Why it matters: ...

Tip: Listen dabao aur sun kar dohrao. Phir Flashcards aur Quiz mein practice karo.`;
  progress.explained++; saveProgress();
}

function makeNotes(){
  const text = $("notesInput").value.trim();
  if(!text){ $("notesOut").textContent = "Pehle chapter ka text paste karo."; return; }
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  const key = sentences.slice(0,5).map((s,i)=>`${i+1}. ${s}`).join("\n");
  const words = {};
  text.toLowerCase().replace(/[^a-z\s]/g," ").split(/\s+/).forEach(w=>{ if(w.length>5) words[w]=(words[w]||0)+1; });
  const keywords = Object.entries(words).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([w])=>w).join(", ");
  $("notesOut").textContent = `Short notes (${$("language").value}):\n\n${key}\n\nKey words: ${keywords || "—"}\n\nRevision tip: in points ko apni zaban mein bol kar samjhao.`;
  progress.notes++; saveProgress();
}

function examPlan(){
  const subject = $("examSubject").value.trim() || "your subject";
  const dateVal = $("examDate").value;
  let countdown = "Exam date select karo to countdown bhi milega.";
  if(dateVal){
    const days = Math.ceil((new Date(dateVal+"T00:00:00") - new Date(new Date().toDateString()))/86400000);
    countdown = days >= 0 ? `Exam mein ${days} din baqi hain.` : "Ye date guzar chuki hai — nayi date select karo.";
  }
  $("examOut").textContent =
`${subject} — Exam Prep
${countdown}

Important question types:
1. Definitions (short, exact)
2. Diagram / labelled drawing (agar subject mein ho)
3. Numericals / worked examples
4. Short notes (5–6 lines)
5. Long question: introduction, points, example, conclusion

Revision plan:
- Din 1–2: purane papers aur important topics ki list
- Beech ke din: roz 2 topics + 10 quiz sawal + flashcards
- Aakhri 2 din: sirf short notes aur formula revision
- Exam se pehli raat: halki revision, jaldi sona`;
}

let quizIndex = 0;
function renderQuiz(){
  const item = QUIZ[quizIndex % QUIZ.length];
  $("quizQ").textContent = item.q;
  $("quizFeedback").textContent = "";
  $("quizScore").textContent = `Score: ${progress.quizRight} / ${progress.quizTotal}`;
  const box = $("quizOptions"); box.innerHTML = "";
  item.options.forEach((opt,i)=>{
    const b=document.createElement("button"); b.type="button"; b.textContent=opt;
    b.addEventListener("click", ()=>{
      progress.quizTotal++;
      if(i===item.answer){ progress.quizRight++; $("quizFeedback").textContent="Correct! "+item.why; }
      else{ $("quizFeedback").textContent="Not quite. Correct answer: "+item.options[item.answer]+". "+item.why; }
      saveProgress(); $("quizScore").textContent = `Score: ${progress.quizRight} / ${progress.quizTotal}`;
    });
    box.appendChild(b);
  });
}

let cardIndex = 0, cardFlipped = false;
function renderCard(){
  const card = CARDS[cardIndex % CARDS.length];
  $("flashcard").textContent = cardFlipped ? card.back : card.front + "\n\n(tap to flip)";
  $("cardStatus").textContent = `Card ${(cardIndex % CARDS.length)+1} of ${CARDS.length} · Known: ${progress.knownCards}`;
}

function renderTimetable(){
  const items = store.get("timetable", []);
  const ul = $("timetable"); ul.innerHTML = "";
  items.sort((a,b)=>a.time.localeCompare(b.time)).forEach((it)=>{
    const li=document.createElement("li"); li.textContent = `${it.time} — ${it.subject}`; ul.appendChild(li);
  });
  if(!items.length) ul.innerHTML = "<li>No timetable yet. Add your first study time.</li>";
}

let timerId = null, secondsLeft = 25*60;
function renderTimer(){
  const m = String(Math.floor(secondsLeft/60)).padStart(2,"0"), s = String(secondsLeft%60).padStart(2,"0");
  $("timer").textContent = `${m}:${s}`;
}

function renderProgress(){
  const el = $("progressOut"); if(!el) return;
  el.textContent =
`Homework explanations: ${progress.explained}
Notes made: ${progress.notes}
Quiz score: ${progress.quizRight} / ${progress.quizTotal}
Flashcards known: ${progress.knownCards}
Study minutes (timer): ${progress.studyMinutes}

Roz thoda sa parho — streak hi kamyabi hai.`;
}

function initTabs(){
  document.querySelectorAll(".tabs button").forEach((btn)=>{
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".tabs button").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".tabpane").forEach(p=>p.hidden = p.id !== "tab-"+btn.dataset.tab);
    });
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  initLanguages(); initTabs(); renderQuiz(); renderCard(); renderTimetable(); renderTimer(); renderProgress();
  $("name").value = store.get("name",""); $("className").value = store.get("className","");
  const greet = ()=>{ const n=$("name").value.trim(); $("greeting").textContent = n ? `Assalamualaikum, ${n}!` : "Assalamualaikum, student!"; };
  greet();
  $("name").addEventListener("input", ()=>{ store.set("name",$("name").value); greet(); });
  $("className").addEventListener("input", ()=> store.set("className",$("className").value));
  $("themeBtn").addEventListener("click", ()=>{ document.body.classList.toggle("dark"); $("themeBtn").textContent = document.body.classList.contains("dark") ? "Light" : "Dark"; });
  $("explainBtn").addEventListener("click", explain);
  $("listenBtn").addEventListener("click", ()=> speak($("answer").textContent));
  $("notesBtn").addEventListener("click", makeNotes);
  $("notesListenBtn").addEventListener("click", ()=> speak($("notesOut").textContent));
  $("examBtn").addEventListener("click", examPlan);
  $("quizNext").addEventListener("click", ()=>{ quizIndex++; renderQuiz(); });
  $("flashcard").addEventListener("click", ()=>{ cardFlipped=!cardFlipped; renderCard(); });
  $("cardNextBtn").addEventListener("click", ()=>{ cardIndex++; cardFlipped=false; renderCard(); });
  $("knowBtn").addEventListener("click", ()=>{ progress.knownCards++; saveProgress(); cardIndex++; cardFlipped=false; renderCard(); });
  $("dontKnowBtn").addEventListener("click", ()=>{ cardFlipped=true; renderCard(); });
  $("ttAdd").addEventListener("click", ()=>{
    const time=$("ttTime").value, subject=$("ttSubject").value.trim();
    if(!time||!subject) return;
    const items=store.get("timetable",[]); items.push({time,subject}); store.set("timetable",items); renderTimetable();
  });
  $("timerStart").addEventListener("click", ()=>{
    if(timerId) return; secondsLeft = 25*60; renderTimer();
    timerId = setInterval(()=>{ secondsLeft--; renderTimer();
      if(secondsLeft<=0){ clearInterval(timerId); timerId=null; progress.studyMinutes+=25; saveProgress(); speak("Study time complete. Well done!"); }
    },1000);
  });
  $("timerStop").addEventListener("click", ()=>{ if(timerId){ clearInterval(timerId); timerId=null; } });
  $("resetBtn").addEventListener("click", ()=>{ progress={explained:0,notes:0,quizRight:0,quizTotal:0,knownCards:0,studyMinutes:0}; saveProgress(); renderQuiz(); renderCard(); });
});
