const callButtons = document.querySelectorAll(".pill");
const simulationStage = document.querySelector(".simulation-stage");
const refSignal = document.querySelector(".ref-signal");
const callTitle = document.querySelector("#callTitle");
const callText = document.querySelector("#callText");
const callConfidence = document.querySelector("#callConfidence");
const stepOne = document.querySelector("#stepOne");
const stepTwo = document.querySelector("#stepTwo");
const stepThree = document.querySelector("#stepThree");
const stepFour = document.querySelector("#stepFour");
const sportTabs = document.querySelectorAll(".sport-tab");
const sportVisuals = document.querySelectorAll(".sport-visual");
const sportKicker = document.querySelector("#sportKicker");
const sportTitle = document.querySelector("#sportTitle");
const sportText = document.querySelector("#sportText");
const sportStepOne = document.querySelector("#sportStepOne");
const sportStepTwo = document.querySelector("#sportStepTwo");
const sportStepThree = document.querySelector("#sportStepThree");
const sportStepFour = document.querySelector("#sportStepFour");

const callData = {
  out: {
    className: "call-out",
    signal: "OUT",
    title: "Ball out of play",
    confidence: "94%",
    text: "The ball fully crosses the touchline before the next touch. RefLens AI sends the center referee an OUT signal.",
    steps: [
      "Camera sees the full field and sideline.",
      "AI tracks the complete ball against the line.",
      "Rule engine confirms the full ball crossed out.",
      "Center ref receives the OUT signal.",
    ],
  },
  offside: {
    className: "call-offside",
    signal: "OFF",
    title: "Offside recommendation",
    confidence: "91%",
    text: "The attacker is beyond the second-last defender when the pass is played. The yellow pass trail and offside line freeze the key moment.",
    steps: [
      "Camera captures the exact pass frame.",
      "AI maps attacker and defender body positions.",
      "Rules engine checks the offside line.",
      "Center ref receives the OFFSIDE signal.",
    ],
  },
  foul: {
    className: "call-foul",
    signal: "FOUL",
    title: "Late-contact foul",
    confidence: "88%",
    text: "The defender arrives late, the attacker falls after contact, and RefLens AI flags the moment for the referee to confirm.",
    steps: [
      "Camera follows both players into the challenge.",
      "Pose detection spots late contact.",
      "The fall direction matches the contact moment.",
      "Center ref receives a FOUL review alert.",
    ],
  },
  handball: {
    className: "call-handball",
    signal: "HAND",
    title: "Handball review",
    confidence: "89%",
    text: "The ball hits an extended arm and changes path. RefLens AI marks the frame so the referee can make the final call.",
    steps: [
      "Camera tracks the ball flight.",
      "Pose detection identifies the raised arm.",
      "Ball contact is matched to the arm position.",
      "Center ref receives a HANDBALL alert.",
    ],
  },
};

const sportData = {
  soccer: {
    kicker: "Main sport",
    title: "Soccer assistant referee",
    text: "Track offsides, balls out of play, fouls, and handballs for games that cannot afford a full referee crew.",
    steps: [
      "Veo-style camera scans the full pitch.",
      "AI tracks ball, players, touchlines, and defender depth.",
      "Rules engine freezes the offside or line-call moment.",
      "Center ref receives a fast signal without stopping the game.",
    ],
  },
  basketball: {
    kicker: "Same vision layer",
    title: "Basketball line and contact support",
    text: "Detect whether a shooter stepped on the three-point line, whether the ball went out, or whether contact should be reviewed.",
    steps: [
      "Camera scans the half court and player spacing.",
      "AI tracks feet, ball release, and the 3-point arc.",
      "Rules engine flags toe-on-line or out-of-bounds moments.",
      "Official gets a quick 2-or-3 point confirmation.",
    ],
  },
  tennis: {
    kicker: "Another camera sport",
    title: "Tennis line-call assistant",
    text: "Track the ball against court boundaries and flag in/out calls for schools or clubs without expensive line-judge systems.",
    steps: [
      "Camera locks onto the court and baseline geometry.",
      "AI follows ball bounce location and speed.",
      "Rules engine compares bounce mark to court boundary.",
      "Player or official receives an in/out signal.",
    ],
  },
};

function setCall(callKey) {
  const next = callData[callKey];
  simulationStage.classList.remove("call-out", "call-offside", "call-foul", "call-handball");
  simulationStage.classList.add(next.className);
  refSignal.textContent = next.signal;
  callTitle.textContent = next.title;
  callText.textContent = next.text;
  callConfidence.textContent = next.confidence;
  [stepOne, stepTwo, stepThree, stepFour].forEach((step, index) => {
    step.textContent = next.steps[index];
  });

  callButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.call === callKey);
  });
}

function setSport(sportKey) {
  const sport = sportData[sportKey];
  sportKicker.textContent = sport.kicker;
  sportTitle.textContent = sport.title;
  sportText.textContent = sport.text;
  [sportStepOne, sportStepTwo, sportStepThree, sportStepFour].forEach((step, index) => {
    step.textContent = sport.steps[index];
  });

  sportTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.sport === sportKey);
  });

  sportVisuals.forEach((visual) => {
    visual.classList.toggle("active", visual.classList.contains(`${sportKey}-sport`));
  });
}

callButtons.forEach((button) => {
  button.addEventListener("click", () => setCall(button.dataset.call));
});

sportTabs.forEach((tab) => {
  tab.addEventListener("click", () => setSport(tab.dataset.sport));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
