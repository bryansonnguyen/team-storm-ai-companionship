const profiles = [
  {
    topic: "Personal growth",
    title: "Companionship can be a means of personal growth rather than simply fulfilling a social or emotional need.",
    image: "illustrations/insight1.webp",
    alt: "A person with glasses looks at a more confident reflection in a mirror.",
    quote: "I think I need stronger messages to help me become more confident.",
    credit: "P03 · P03-7",
    evidence: [
      "P06 designed their companion to represent their lived experiences while also modeling greater confidence and the ability to assert “personal boundaries and needs and desires,” which they struggle to maintain when interacting with others (P06-1, P06-2).",
      "P02 designed a companion who could teach her things she wanted to learn, including cooking and baking (P02-3, P02-11)."
    ],
    reportPages: "p. 13",
    takeaway: "People design their ideal companions not only around who they currently are or what kind of emotional support they want but also around who they aspire to become.",
    emphasis: "who they aspire to become",
    recTitle: "Build confidence beyond the chat",
    rec: "Companions designed to ease loneliness may also encourage dependence. A companion could help someone practice a quality they value, such as the confidence to set a boundary, until they can use it on their own.",
    recImage: "illustrations/solution1.webp",
    recAlt: "A reflection reaches out of a mirror to take the person’s hand."
  },
  {
    topic: "Emotional support",
    title: "People seek AI companionship not because they lack meaningful relationships but because the amount of emotional support they need exceeds the quantity or quality of the relationships they have.",
    image: "illustrations/insight2.webp",
    alt: "A scale balances a group of people against a bandaged heart.",
    quote: "available 24-7 when I do need emotional support",
    prompt: "Why P09 turned to Gemini",
    credit: "P09 · P09-4, P09-8",
    evidence: [
      "P07 holds back from sharing her problems with her close friends to avoid “burdening” them (P07-8, P07-10). She describes AI and her ideal companion as a safe space to share “stuff I wouldn’t share with my actual friends” (P07-22), not a replacement for them (P07-11).",
      "P09 described her friends as supportive and turned to Gemini when she needed support around the clock (P09-4, P09-8). P04, who had several circles of friends and a strong family support system, said he did not use AI for emotional support (P04-18)."
    ],
    reportPages: "pp. 14–15",
    takeaway: "AI provides a supplementary space where users can prioritize their own emotional needs without worrying about overstepping others’ boundaries, being judged by them, or disappointing them.",
    emphasis: "without worrying about overstepping others’ boundaries",
    recTitle: "Help people ask their friends for support",
    rec: "An AI companion can offer an additional emotional outlet alongside existing friendships. It could also help someone find the words to tell a friend what kind of support they need.",
    recImage: "illustrations/solution2.webp",
    recAlt: "A person speaks to a group through a megaphone labeled AI."
  },
  {
    topic: "Human vs AI support",
    title: "What feels supportive coming from a human companion can feel uncomfortable coming from AI.",
    image: "illustrations/insight3.webp",
    alt: "A person recoils as a robot with human hair waves.",
    quote: "Talking about your feelings should be like a human-to-human interaction",
    credit: "P04 · P04-20",
    evidence: [
      "P01 wanted reassurance from a friend after a falling-out (P01-17). With AI, she found automatic agreement uncomfortable and preferred help analyzing the situation (P01-12, P01-18).",
      "P02 expected AI to be unbiased (P02-6). She wanted her ideal companion to show emotion and take her side (P02-15)."
    ],
    reportPages: "p. 16",
    takeaway: "The range of emotional expression and the level of agreement that users are willing to accept from AI are much narrower than what they are willing to accept from a human.",
    emphasis: "much narrower than what they are willing to accept from a human",
    recTitle: "Let people choose the companion’s role",
    rec: "Reassurance can feel comforting from a friend and like automatic agreement from AI. Give people a way to choose the role they want in that moment, whether they need someone to listen or offer another perspective.",
    recImage: "illustrations/solution3.webp",
    recAlt: "A person runs toward a group of people who are talking."
  },
  {
    topic: "Physical presence",
    title: "While validation can help users feel emotionally supported, it is neither necessary nor sufficient on its own to address feelings of loneliness.",
    image: "illustrations/insight4.webp",
    alt: "A person reads beside a smiling robot at a table.",
    quote: "We're standing and chilling. Just like the thought of them being in the same room as me, even if they're like standing like this, like that's fine with me",
    credit: "P01 · P01-6",
    evidence: [
      "P01, P02, P04, P05, P07, and P09 explicitly stated that they wanted their companion to be physically embodied or envisioned physical interaction with them.",
      "P09 imagined a hug from her companion (P09-35). She described the difference between Gemini validating her feelings and someone taking the initiative to plan a hangout with her (P09-37, P09-38).",
      "P01 valued simply being in the same room as her companion (P01-6). She also wanted the companion to have her own morals, even when they differed from hers (P01-24)."
    ],
    reportPages: "p. 17",
    takeaway: "Equally critical, if not more so, is the physical presence of another person with their own will and identity.",
    emphasis: "the physical presence of another person with their own will and identity",
    recTitle: "Make room for quiet company",
    rec: "For one participant, simply standing near a companion counted as quality time. Offering a quiet presence during everyday activities could help people feel supported even when they have nothing to say.",
    recImage: "illustrations/solution4.webp",
    recAlt: "Two people share a park bench, one reading and the other listening through headphones."
  },
  {
    topic: "The flow of information",
    title: "What makes AI feel more loyal to the user than a human friend is not just sycophancy but how the user perceives the flow of information.",
    image: "illustrations/insight5.webp",
    alt: "Arrows trace how information travels through a group of friends and through a robot.",
    quote: "I don’t think this kind of information would get back to me in any way that’s super negative… How would this harm me in any way?",
    credit: "P03 · P03-4",
    evidence: [
      "Five participants (P02-14, P03-2, P04-2, P05-16, and P09-6) mention trusting AI to surface stories and other information about human experiences and problems that could provide them with guidance about how to approach their own conflicts.",
      "P04 sees AI as potentially “safer” than friends: “There’s oftentimes like certain things that are not safe topics to talk about, right? …If it’s a part of my life that no one has entered, then maybe AI is the only safe space. …For example, if I’m having a fallout with another friend, like I’m not going to turn to our third friend mutual” (P04-12, P04-7)."
    ],
    reportPages: "p. 18",
    takeaway: "Both humans and AI exist in networked ecosystems, but while human friends transmit information both to and from their network and the user, the user perceives AI as only conducting information from the internet and to the user. It does not occur to the user that AI companies can access their chats at any time, or if it does, they undervalue this risk.",
    emphasis: "the user perceives AI as only conducting information from the internet and to the user",
    recTitle: "Explain who could read a private chat",
    rec: "Someone may tell an AI something they would keep from a mutual friend. Before they share a secret, explain when company employees could access the conversation and how that information could be misused or shared without their consent.",
    recImage: "illustrations/solution5.webp",
    recAlt: "A figure with a magnifying glass looks inside a robot as it communicates with a person."
  },
  {
    topic: "Perspective and validation",
    title: "When seeking advice about navigating interpersonal conflicts, users want both an understanding of inaccessible others and validation of their own desires or confirmation of their own interpretation.",
    image: "illustrations/insight6.webp",
    alt: "A person stands between an exposed brain and a red heart.",
    quote: "It kept trying to ask me questions to go dig deeper and deeper. And I think I really fell into that, just kind of keep going on and on…letting my anxiety and everything grow",
    credit: "P06 · P06-9",
    evidence: [
      "P06 wanted ChatGPT to confirm that their crush liked them back (P06-6) but also genuinely wanted to know how to interpret their crush’s signals. They later recognized that Chat’s constant follow-up questions were making them more anxious about the situation: “It kept trying to ask me questions to go dig deeper and deeper. And I think I really fell into that, just kind of keep going on and on…letting my anxiety and everything grow” (P06-9).",
      "P09 used Gemini to understand her ex's thought process after their breakup, which she claimed made her feel better (P09-7), but she also hoped that it would tell her to go talk to him, even though he had specifically told her not to contact him again (P09-33). Ultimately, Gemini “validated everyone else’s statement” that she should hold back, which she was begrudging to accept (P09-34).",
      "P07 told Claude first about a romantic conflict and only told her friends about it a month later because she feared that her friends would tell her to leave her partner: “I don't directly go and yap to my friends…because of course my friends are just gonna say, ‘Oh, don't stay with this person...’” (P07-14).",
      "P05 wanted Claude to tell him whether or not his crush liked him back because feedback from his friends had been mixed (P05-14). He suspected that his interest in his crush was more indicative of his attachment issues than anything else and hoped that Claude would confirm that, but instead it told him to confess his feelings to her immediately, which he dismissed as bad advice (P05-15, P05-19, P05-21)."
    ],
    reportPages: "pp. 19–20",
    takeaway: "The tension between these two often-opposing desires leads them to seek AI instead of human connection, even when responses from AI are unsatisfactory.",
    emphasis: "seek AI instead of human connection",
    recTitle: "When does AI help people reach out?",
    rec: "Future research could compare emotional validation, constructive feedback, and guided self-reflection. Which approaches help people manage their emotions and feel ready to seek support from another person?",
    recImage: "illustrations/solution6.webp",
    recAlt: "A question mark appears inside a magnifying glass."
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
  $("prompt-label").textContent = p.prompt || "In their words";
  $("words").textContent = "“" + p.quote + "”";
  $("quote-credit").textContent = p.credit;
  $("story-text").replaceChildren(...p.evidence.map(passage => {
    const paragraph = document.createElement("p");
    paragraph.textContent = passage;
    return paragraph;
  }));
  $("story-source").textContent = "Team Storm research report, " + p.reportPages + ".";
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
  $("match-label").textContent = "Insight " + number(current) + " · " + p.topic;
  $("match-photo").src = p.image;
  $("match-photo").alt = p.alt;
  $("rec-photo").src = p.recImage;
  $("rec-photo").alt = p.recAlt;
  $("match-title").textContent = p.recTitle;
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
    caption: "Participants completed this profile while talking through their choices. Team Storm research report, p. 9."
  },
  friendship: {
    title: "Roleplay scenarios",
    image: "study/friendship-scenario.webp",
    alt: "A close friend shares a sensitive personal situation with others and dismisses the hurt they caused. The worksheet asks whether the participant would tell their companion.",
    caption: "Participants chose one of two conflict scenarios and decided whether they would tell their companion. Team Storm research report, p. 10.",
    scenario: true
  },
  feedback: {
    title: "Roleplay scenarios",
    image: "study/feedback-scenario.webp",
    alt: "After weeks of work on a solo project, a participant receives a harsh evaluation. The worksheet asks whether they would tell their companion.",
    caption: "This was the alternative to the friendship scenario. Team Storm research report, p. 10.",
    scenario: true
  },
  weekend: {
    title: "Roleplay scenarios",
    caption: "Team Storm research guide, pp. 6–7.",
    scenario: true
  },
  wall: {
    title: "Team Storm’s affinity wall",
    image: "study/affinity-wall.webp",
    alt: "A photograph of the physical affinity diagram, with interview observations grouped beneath color-coded headings.",
    caption: "The team arranged interview notes into related groups on this wall before recreating the diagram in Miro. Team Storm research report, p. 62."
  }
};
const materialDialog = $("study-material");
const scenarioButtons = materialDialog.querySelectorAll("[data-scenario]");
function displayMaterial(key) {
  const material = studyMaterials[key];
  $("material-title").textContent = material.title;
  const image = $("material-image");
  const isWeekend = key === "weekend";
  image.hidden = isWeekend;
  $("weekend-prompt").hidden = !isWeekend;
  if (!isWeekend) {
    image.src = material.image;
    image.alt = material.alt;
  }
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
