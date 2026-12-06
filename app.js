const profiles = [
  {
    topic: "Personal growth",
    title: "Companionship can be a means of personal growth rather than simply fulfilling a social or emotional need.",
    image: "photos/journal.webp",
    alt: "A person writes in an open journal filled with handwriting and drawings of fish.",
    quote: "I think I need stronger messages to help me become more confident.",
    credit: "P03 · P03-7",
    evidence: "P06 designed their companion to represent their lived experiences while also modeling greater confidence and the ability to assert “personal boundaries and needs and desires,” which they struggle to maintain when interacting with others (P06-1, P06-2).",
    evidenceImage: "photos/evidence/aspiration-portrait.webp",
    evidenceAlt: "Black-and-white portrait of a woman looking into the distance.",
    takeaway: "People design their ideal companions not only around who they currently are or what kind of emotional support they want but also around who they aspire to become.",
    emphasis: "who they aspire to become",
    recTitle: "Practice setting a boundary",
    rec: "Invite someone to rehearse a boundary with their companion, then choose words they would feel comfortable using with a friend.",
    recImage: "recommendation-1.webp",
    recAlt: "A hand draws a boundary around a keepsake in a notebook."
  },
  {
    topic: "Emotional support",
    title: "People seek AI companionship not because they lack meaningful relationships but because the amount of emotional support they need exceeds the quantity or quality of the friends they have.",
    image: "photos/embrace.webp",
    alt: "Two people hold each other in a close embrace.",
    quote: "available 24-7 when I do need emotional support",
    prompt: "Why P09 turned to Gemini",
    credit: "P09 · P09-4, P09-8",
    evidence: "P07 holds back from sharing her problems with her close friends to avoid “burdening” them (P07-8, P07-10). She describes AI and her ideal companion as a safe space to share “stuff I wouldn’t share with my actual friends” (P07-22), not a replacement for them (P07-11).",
    evidenceImage: "photos/evidence/burden-sculpture.webp",
    evidenceAlt: "A sculpture of a figure carrying several other figures on its shoulders.",
    takeaway: "AI provides a supplementary space where users can prioritize their own emotional needs without worrying about overstepping others’ boundaries, being judged by them, or disappointing them.",
    emphasis: "without worrying about overstepping others’ boundaries",
    recTitle: "Make it easier to reach out",
    rec: "After someone talks through a problem, offer to help them ask a friend if they have time to listen.",
    recImage: "recommendation-2.webp",
    recAlt: "Two folded paper cards face each other, each showing a speech bubble."
  },
  {
    topic: "Human vs AI support",
    title: "What feels supportive coming from a human companion can feel uncomfortable coming from an AI.",
    image: "photos/reaching-hands.webp",
    alt: "Two people reach toward each other, their fingertips touching against a pale background.",
    quote: "Talking about your feelings should be like a human-to-human interaction",
    credit: "P04 · P04-20",
    evidence: "P02 expected AI to be less biased than a close friend, but expected her ideal companion to be partial toward her and to express emotion",
    evidenceImage: "recommendation-3.webp",
    evidenceAlt: "Two buttons, one marked with an ear and the other with a light bulb.",
    takeaway: "People apply different standards and have different mental models for what AI should do and what a companion should be.",
    emphasis: "what AI should do and what a companion should be",
    recTitle: "Let people choose the role",
    rec: "Give the person a choice about what they want in that moment. They might want someone to listen, offer reassurance, or suggest another perspective.",
    recImage: "recommendation-3.webp",
    recAlt: "Two buttons, one marked with an ear and the other with a light bulb."
  },
  {
    topic: "Quiet company",
    title: "People want to feel like their companion is there with them, but what creates that feeling depends on what they need from it.",
    image: "photos/cat-in-arms.webp",
    alt: "A cat looks out from the arms of a person holding it close.",
    observation: "P08 imagined a cat and said being able to see and touch it was essential to feeling supported",
    credit: "Team Storm",
    evidence: "P02 thought hearing a voice would make an AI companion feel more believable",
    evidenceImage: "photos/evidence/telephone-booth.webp",
    evidenceAlt: "A person holds a green receiver to their ear inside a telephone booth.",
    takeaway: "An AI companion should help users feel supported even when they have nothing to say.",
    emphasis: "supported even when they have nothing to say",
    recTitle: "Offer quiet company",
    rec: "Let someone invite a companion to stay while they cook or study. Give them the choice to hear a familiar voice or share the time in silence.",
    recImage: "recommendation-5.webp",
    recAlt: "A hand rests on a face-down phone beside a cup of tea."
  },
  {
    topic: "The flow of information",
    title: "What makes AI feel more loyal to the user than a human friend is not just sycophancy but how the user perceives the flow of information.",
    image: "photos/phone.webp",
    alt: "A person looks at a brightly lit phone screen.",
    quote: "I don’t think this kind of information would get back to me in any way that’s super negative… How would this harm me in any way?",
    credit: "P03",
    evidence: "P04 “There’s oftentimes like certain things that are not safe topics to talk about, right? …If it’s a part of my life that no one has entered, then maybe AI is the only safe space. …For example, if I’m having a fallout with another friend, like I’m not going to turn to our third friend mutual.”",
    evidenceImage: "photos/evidence/safe-space.webp",
    evidenceAlt: "A painted patch of pavement reads “This is a safe space.”",
    takeaway: "Both humans and AI exist in networked ecosystems, but while human friends transmit information both to and from their network and the user, the user perceives AI as only conducting information from the internet and to the user. It does not occur to the user that AI companies can access their chats at any time, or if it does, they undervalue this risk.",
    emphasis: "the user perceives AI as only conducting information from the internet and to the user",
    recTitle: "Show who can access a conversation",
    rec: "Before someone shares a sensitive story, explain who can access the chat, how long it is kept, and what the person can delete.",
    recImage: "recommendation-4.webp",
    recAlt: "A voice recorder sits among personal photographs."
  }
];
const $ = id => document.getElementById(id);
const saved = new Set();
let current = 0;
let drag = null;
const card = $("swipe-card");
const panel = $("panel");
const number = i => String(i + 1).padStart(2, "0");

function updateSaved() {
  const active = saved.has(current);
  $("heart").setAttribute("aria-pressed", String(active));
  $("heart").setAttribute("aria-label", (active ? "Remove from saved: " : "Save insight: ") + profiles[current].topic);
  $("heart").firstElementChild.textContent = active ? "♥" : "♡";
  $("count").textContent = saved.size;
}
function resetDrag() {
  drag = null;
  card.style.transform = "";
  $("swipe-stamp").textContent = "";
}
function focusDeck(target) {
  target.focus({preventScroll:true});
  $("deck-shell").scrollIntoView({block:"start"});
}
function renderTakeaway(text, emphasis) {
  const container = $("insight-takeaway");
  const start = text.indexOf(emphasis);
  if (start < 0) {
    container.textContent = text;
    return;
  }
  const strong = document.createElement("strong");
  strong.textContent = emphasis;
  container.replaceChildren(text.slice(0, start), strong, text.slice(start + emphasis.length));
}
function select(i, jump = false) {
  resetDrag();
  current = i;
  const p = profiles[i];
  $("profile").hidden = false;
  $("match-screen").hidden = true;
  $("context").open = false;
  $("profile-label").textContent = "Insight " + number(i) + " / " + number(profiles.length - 1);
  $("profile-title").textContent = p.title;
  $("profile-photo").src = p.image;
  $("profile-photo").alt = p.alt;
  $("prompt-label").textContent = p.prompt || (p.quote ? "In their words" : "From the research team");
  $("words").hidden = !p.quote;
  $("words").textContent = p.quote ? "“" + p.quote + "”" : "";
  $("observation").hidden = !p.observation;
  $("observation").textContent = p.observation || "";
  $("quote-credit").textContent = p.credit;
  $("story-picture").src = p.evidenceImage;
  $("story-picture").alt = p.evidenceAlt;
  $("story-text").textContent = p.evidence;
  renderTakeaway(p.takeaway, p.emphasis);
  Array.from($("index").children).forEach((b,j) => {
    b.classList.toggle("active", j === i);
    b.setAttribute("aria-current", String(j === i));
  });
  updateSaved();
  if(jump) { focusDeck(card); $("announce").textContent = "Showing " + p.topic; }
}
function openMatch() {
  const p = profiles[current];
  resetDrag();
  $("profile").hidden = true;
  $("match-screen").hidden = false;
  $("match-label").textContent = "Insight " + number(current) + " · Your match";
  $("match-photo").src = p.image;
  $("match-photo").alt = p.alt;
  $("rec-photo").src = p.recImage;
  $("rec-photo").alt = p.recAlt;
  $("matched-name").textContent = p.topic;
  $("rec-title").textContent = p.recTitle;
  $("rec-copy").textContent = p.rec;
  focusDeck($("match-title"));
}
function nextInsight() { select((current + 1) % profiles.length, true); }
profiles.forEach((p,i) => {
  const button = document.createElement("button");
  button.className = "index-row";
  button.textContent = number(i) + "　" + p.topic;
  button.onclick = () => select(i,true);
  $("index").append(button);
});
$("heart").onclick = () => {
  if(saved.has(current)) saved.delete(current); else saved.add(current);
  updateSaved();
};
$("pass").onclick = nextInsight;
$("match").onclick = openMatch;
$("back").onclick = () => select(current,true);
$("continue").onclick = nextInsight;
card.addEventListener("keydown",e => {
  if(e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  if(e.key === "ArrowRight") { e.preventDefault(); openMatch(); }
  if(e.key === "ArrowLeft") { e.preventDefault(); nextInsight(); }
});
card.addEventListener("pointerdown", e => {
  if(e.target.closest("button") || !e.isPrimary || e.button !== 0) return;
  drag = {x:e.clientX, y:e.clientY, id:e.pointerId};
  card.setPointerCapture(e.pointerId);
});
card.addEventListener("pointermove", e => {
  if(drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  if(Math.abs(dx) <= Math.abs(e.clientY - drag.y)) return;
  const offset = Math.max(-100, Math.min(100, dx * .6));
  card.style.transform = "translateX("+offset+"px) rotate("+offset*.06+"deg)";
  $("swipe-stamp").textContent = Math.abs(dx) > 35 ? (dx>0?"Match ♡":"Next") : "";
});
card.addEventListener("pointerup", e => {
  if(drag?.id !== e.pointerId) return;
  const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
  resetDrag();
  if(Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
  if(dx > 0) openMatch(); else nextInsight();
});
card.addEventListener("pointercancel", resetDrag);
$("close").onclick = () => panel.close();
$("saved").onclick = () => {
  $("dialog-label").textContent="Your collection";
  $("body").replaceChildren();
  const title=document.createElement("h2");
  title.textContent="Saved insights";
  $("body").append(title);
  if(!saved.size) {
    const p=document.createElement("p");
    p.textContent="Tap the heart on an insight photo to save it here.";
    $("body").append(p);
  }
  for(const i of saved) {
    const row=document.createElement("button"), img=document.createElement("img");
    row.className="saved-row";img.src=profiles[i].image;img.alt="";
    row.append(img,profiles[i].topic);
    row.onclick=()=>{panel.close();select(i,true);};
    $("body").append(row);
  }
  panel.showModal();
};
document.querySelector(".cover-profile").addEventListener("click",()=>select(0));
select(0);
const links = Array.from(document.querySelectorAll(".chapters a"));
const chapters = links.map(link => document.querySelector(link.hash));
let scheduled = false;
function markChapter() {
  const edge = document.querySelector(".chapters").offsetHeight + 65;
  let active = -1;
  chapters.forEach((el, i) => { if (el.getBoundingClientRect().top <= edge) active = i; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = chapters.length - 1;
  links.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scheduled = false;
}
function queueChapter() {
  if (!scheduled) { scheduled = true; requestAnimationFrame(markChapter); }
}
window.addEventListener("scroll", queueChapter, {passive:true});
window.addEventListener("resize", queueChapter);
markChapter();

const studyMaterials = {
  profile: {
    title: "Design your dream companion",
    image: "study/companion-profile.webp",
    alt: "Miro worksheet asking for a companion’s name, pronouns, age, appearance, personality, and fun facts.",
    caption: "Participants completed this profile while talking through their choices. Team Storm research report, PDF p. 11."
  },
  friendship: {
    title: "Roleplay scenarios",
    image: "study/friendship-scenario.webp",
    alt: "A close friend shares a sensitive personal situation with others and dismisses the hurt they caused. The worksheet asks whether the participant would tell their companion.",
    caption: "Participants chose one scenario and decided whether they would tell their companion. Team Storm research report, PDF p. 12.",
    scenario: true
  },
  feedback: {
    title: "Roleplay scenarios",
    image: "study/feedback-scenario.webp",
    alt: "After weeks of work on a solo project, a participant receives a harsh evaluation. The worksheet asks whether they would tell their companion.",
    caption: "This was the alternative to the friendship scenario. Team Storm research report, PDF p. 12.",
    scenario: true
  },
  wall: {
    title: "Team Storm’s affinity wall",
    image: "study/affinity-wall.webp",
    alt: "A photograph of the physical affinity diagram, with interview observations grouped beneath color-coded headings.",
    caption: "The team arranged interview notes into related groups on this wall before recreating the diagram in Miro. Team Storm research report, PDF p. 28."
  }
};
const materialDialog = $("study-material");
const scenarioButtons = materialDialog.querySelectorAll("[data-scenario]");
function displayMaterial(key) {
  const material = studyMaterials[key];
  $("material-title").textContent = material.title;
  $("material-image").src = material.image;
  $("material-image").alt = material.alt;
  $("material-caption").textContent = material.caption;
  $("scenario-options").hidden = !material.scenario;
  scenarioButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.scenario === key));
  });
}
document.querySelectorAll("[data-material]").forEach(button => {
  button.addEventListener("click", () => {
    displayMaterial(button.dataset.material);
    materialDialog.showModal();
  });
});
scenarioButtons.forEach(button => {
  button.addEventListener("click", () => displayMaterial(button.dataset.scenario));
});
$("material-close").addEventListener("click", () => materialDialog.close());
