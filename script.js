// =======================
// QUESTIONS & TRAITS
// =======================
const questions = [
  { text: "I find it easy to take charge of a situation.", trait: "aggressive" },
  { text: "I conform to accept behaviour even if it is not what I would choose myself.", trait: "submissive" },
  { text: "The volume of my voice, when faced with confrontations, is about average.", trait: "assertive" },
  { text: "I would feel vulnerable if I were suddenly put in charge of handling a crisis.", trait: "submissive" },
  { text: "I often fold my hands together when nervous.", trait: "submissive" },
  { text: "I often have to raise my voice to achieve results.", trait: "aggressive" },
  { text: "I do not use sarcasm and ridicule to obtain my way.", trait: "assertive" },
  { text: "I believe that how people behave is up to them.", trait: "assertive" },
  { text: "I find it easy to put forward my viewpoint even when other persons are trying to put forward theirs.", trait: "aggressive" },
  { text: "Even if I do get nervous, I rarely fidget.", trait: "assertive" },
  { text: "I am often critical of my own behaviours.", trait: "submissive" },
  { text: "I find it difficult to look people in the eye when there is a problem between us.", trait: "submissive" },
  { text: "I often wag my finger at people or jab it in their direction to emphasize a point.", trait: "aggressive" },
  { text: "I believe that people should behave in certain acceptable ways.", trait: "aggressive" },
  { text: "I can be very persistent and usually obtain my own way.", trait: "aggressive" },
  { text: "The hesitancy in my voice makes me appear nervous.", trait: "submissive" },
  { text: "Even when listening to the views of other people, I keep sight of my own views.", trait: "assertive" },
  { text: "When people try and obtain their way by making me feel sympathetic towards them, I ensure they stay responsible for finding their own solutions.", trait: "assertive" },
  { text: "I believe that being open about how I feel assists in achieving clear communication.", trait: "assertive" },
  { text: "If anyone tries to 'bully' me,I can give as well as I recieve", trait: "aggressive" },
  { text: "I can use sarcasm to let people know what i think of them", trait: "aggressive" },
  { text: "I feel uncomfortable when people critize me.", trait: "submissive" },
  { text: "When people try and force me to do something, I usually manage to achieve a compromise with which we both are happy", trait: "assertive" },
  { text: "I rarely see the validity of people's critcisms of me.", trait: "aggressive" },
  { text: "I tend to approach problems in a consultative and democratic manner.", trait: "assertive" },
  { text: "It would embarrass me to tell people how I really feel.", trait: "submissive" },
  { text: "I find it easy to let people put forward their views in preference to my own.", trait: "submissive" },
  { text: "If other people land themselves in difficulties;that is their problem.", trait: "aggressive" },
  { text: "I find it difficult to stand my ground in an argument with someone else.", trait: "submissive" },
  { text: "I have learned a lot by listening to criticism.", trait: "assertive" },
  { text: "I feel easily intimidated by more forceful people.", trait: "submissive" },
  { text: "I beilve that being open about one's emotions is a sign of vulnerability,so i rarely do it.", trait: "aggressive" },
  { text: "I find it easy to relate to, and to feel responsible for, other person to come to a compromise.", trait: "submissive" },
  { text: "I will make make eye contact with people, but not to such an extent that they are made uncomfortable by it.", trait: "assertive" }

];

const traitDescriptions = {
  aggressive: "You are bold, energetic, and often take charge. People may find you strong-willed, sometimes intimidating, but you thrive in leadership roles.",
  assertive: "You communicate confidently and fairly. You stand up for yourself while respecting others.",
  submissive: "You are gentle, adaptable, and avoid conflict. People trust you for your calm and cooperative nature.",
  "aggressive-assertive": "You balance strength with fairness. You know when to push forward and when to stand your ground respectfully.",
  "aggressive-submissive": "You may swing between boldness and quietness depending on the situation, making you flexible.",
  "assertive-submissive": "You are calm but confident when needed. You stay composed while standing for yourself.",
  "aggressive-assertive-submissive": "You show traits of all three! You adapt to situations easily — sometimes leading, supporting, or balancing both."
};
const traitInfo = {
  "aggressive": {
    traits: [
      "Focused on achieving goals at any cost.",
      "Dominates conversations or situations.",
      "May disregard others’ feelings or rights.",
      "Can be perceived as controlling or intimidating.",
      "Results-driven but may create fear or resentment in others."
    ],
    improve: [
      "Pause before reacting; think about the impact on others.",
      "Practice empathy: consider others’ feelings and perspectives.",
      "Replace blaming or commanding words with collaborative language.",
      "Work on emotional regulation to reduce impulsive responses.",
      "Learn to negotiate and compromise rather than force outcomes."
    ]
  },
  "assertive": {
    traits: [
      "Confident in expressing thoughts and feelings clearly.",
      "Respects both own rights and others’ rights.",
      "Open to negotiation and discussion.",
      "Can manage conflicts calmly and constructively.",
      "Listens to and considers others’ opinions."
    ],
    improve: [
      "Practice saying your thoughts clearly without apologizing unnecessarily.",
      "Learn active listening skills to acknowledge others’ perspectives.",
      "Use “I” statements to express yourself without blaming.",
      "Build confidence through small, everyday assertive interactions.",
      "Set clear personal boundaries respectfully."
    ]
  },
  "submissive": {
    traits: [
      "Gentle and cooperative.",
      "Avoids conflict and seeks harmony.",
      "May let others take the lead.",
      "Prefers stability over confrontation.",
      "Can be trusting and reliable."
    ],
    improve: [
      "Practice asserting yourself consistently.",
      "Set personal boundaries and communicate them.",
      "Learn to express opinions respectfully.",
      "Build confidence in decision-making.",
      "Balance flexibility with standing your ground."
    ]
  },
  "aggressive-assertive": {
    traits: [
      "Confident, outspoken, and goal-oriented.",
      "Can push for results while still considering others at times.",
      "May come across as forceful or domineering if aggressive traits dominate."
    ],
    improve: [
      "Practice respectful communication—assert your needs without overpowering others.",
      "Listen actively and consider others’ opinions.",
      "Balance determination with empathy to maintain positive relationships.",
      "Use collaboration and compromise to achieve goals effectively."
    ]
  },
  "assertive-submissive": {
    traits: [
      "Speaks up sometimes, but may yield in certain situations.",
      "Balances own needs with others’, avoids conflict when stakes are high.",
      "Flexible and considerate, but can feel indecisive or overlooked."
    ],
    improve: [
      "Practice asserting yourself consistently, even in small situations.",
      "Stand your ground when necessary.",
      "Reflect on personal boundaries and priorities.",
      "Build confidence through small, everyday decision-making."
    ]
  },
  "aggressive-submissive": {
    traits: [
      "Alternates between pushing for goals and yielding to others.",
      "Can be unpredictable—sometimes forceful, sometimes passive.",
      "May struggle with consistency and decision-making."
    ],
    improve: [
      "Practice consistent communication, balancing assertiveness with respect.",
      "Stand firm when needed and yield strategically.",
      "Build self-confidence through small decisions and boundary-setting.",
      "Focus on managing emotions to reduce impulsive aggressive reactions."
    ]
  },
  "aggressive-assertive-submissive": {
    traits: [
      "Highly variable behavior: confident, forceful, or yielding depending on the situation.",
      "May struggle with consistency and predictability.",
      "Can be adaptable but also confusing for themselves and others.",
      "Responses often depend on mood, context, or perceived pressure."
    ],
    improve: [
      "Develop self-awareness to recognize which trait is dominating in each situation.",
      "Practice consistent, balanced communication—assertive without being aggressive, firm without being submissive.",
      "Build decision-making confidence to reduce indecisiveness.",
      "Learn to manage emotions to avoid impulsive aggressive or overly yielding reactions."
    ]
  }
};
// =======================
// ELEMENT REFERENCES
// =======================
let currentQuestion = 0;
let scores = { aggressive: 0, assertive: 0, submissive: 0 };
const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const questionEl = document.getElementById("question");
const progressEl = document.getElementById("progress");
const resultText = document.getElementById("resultText");
const characterImg = document.getElementById("characterImg");
const overlay = document.getElementById("transitionOverlay");

// =======================
// START QUIZ
// =======================
document.getElementById("startBtn").addEventListener("click", () => {
  home.classList.remove("active");
  quiz.classList.add("active");
  loadQuestion();
});

// =======================
// LOAD QUESTION
// =======================
function loadQuestion() {
  if (currentQuestion < questions.length) {
    let q = questions[currentQuestion];
    questionEl.textContent = q.text;
    progressEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  } else {
    eraseTransition();
  }
}

// =======================
// QUIZ → RESULT TRANSITION
// =======================
function eraseTransition() {
  overlay.style.display = 'block';
  anime({
    targets: overlay,
    clipPath: ['circle(0% at 50% 50%)', 'circle(150% at 50% 50%)'],
    duration: 800,
    easing: 'easeInOutQuad',
    complete: () => {
      quiz.classList.remove('active');
      result.classList.add('active');
      showResult();
      anime({
        targets: overlay,
        clipPath: ['circle(150% at 50% 50%)', 'circle(0% at 50% 50%)'],
        duration: 800,
        easing: 'easeInOutQuad',
        complete: () => { overlay.style.display = 'none'; }
      });
    }
  });
}

// =======================
// HANDLE ANSWER CLICK
// =======================
document.querySelectorAll(".option").forEach(btn => {
  btn.addEventListener("click", () => {
    let value = parseInt(btn.getAttribute("data-value")) || 1;
    let trait = questions[currentQuestion].trait;
    scores[trait] += value;
    currentQuestion++;
    loadQuestion();
  });
});

// =======================
// SHOW RESULT
// =======================
function showResult() {
  let { aggressive, assertive, submissive } = scores;
  let max = Math.max(aggressive, assertive, submissive);
  let dominant = [];
  if (aggressive === max) dominant.push("aggressive");
  if (assertive === max) dominant.push("assertive");
  if (submissive === max) dominant.push("submissive");

  let finalTrait = dominant.join("-"); // matches keys in traitInfo
  // BACKGROUND COLOR BASED ON DOMINANT TRAITS
const body = document.body;

if (dominant.length === 1) {
  if (dominant[0] === "aggressive") body.style.background = "#ffdddd";  // red tone
  if (dominant[0] === "assertive") body.style.background = "#fff6cc";  // yellow tone
  if (dominant[0] === "submissive") body.style.background = "#ddeeff";  // blue tone
} 
else if (dominant.length === 2) {
  if (dominant.includes("aggressive") && dominant.includes("assertive")) body.style.background = "#ffebcc"; // orange
  if (dominant.includes("aggressive") && dominant.includes("submissive")) body.style.background = "#e0b3ff"; // purple
  if (dominant.includes("assertive") && dominant.includes("submissive")) body.style.background = "#ccffdd"; // green
} 
else if (dominant.length === 3) {
  body.style.background = "#e0e0e0"; // neutral gray
}

  // Display result text
  resultText.textContent = `You are: ${dominant.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(" + ")}!`;

  // Character image
  characterImg.src = `${finalTrait}.png`;

  // Populate traits & improvement
  const traitsList = document.getElementById("traitsList");
  const improveList = document.getElementById("improveList");
  traitsList.innerHTML = "";
  improveList.innerHTML = "";

  const info = traitInfo[finalTrait]; // key must exactly match traitInfo keys
  if (info) {
    info.traits.forEach(t => {
      let li = document.createElement("li");
      li.textContent = t;
      traitsList.appendChild(li);
    });
    info.improve.forEach(i => {
      let li = document.createElement("li");
      li.textContent = i;
      improveList.appendChild(li);
    });
  } else {
    traitsList.innerHTML = "<li>No traits found.</li>";
    improveList.innerHTML = "<li>No improvements found.</li>";
  }
}
 

// =======================
// RESTART QUIZ
// =======================
document.getElementById("restartBtn").addEventListener("click", () => {
  scores = { aggressive: 0, assertive: 0, submissive: 0 };
  currentQuestion = 0;
  result.classList.remove("active");
  home.classList.add("active");
});

// =======================
// BUTTON CLICK SOUND
// =======================
const clickSound = new Audio("pop.mp3");
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
  });
});