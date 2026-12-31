(() => {
  'use strict';

  // ---------- Narrative content ----------

  const HASINA_LINES = [
    "You are Hasina.",
    "You draw the coin. It lands on S.",
    "An armed escort meets you at your door. There is food, water, and a vehicle with a full tank.",
    "The convoy moves at night. The road is cleared before you reach it.",
    "At the border, a guard checks a list. Your name is on it.",
    "The gate opens. You walk through.",
    "You did not choose to be born here. You did not choose the escort. You chose to walk forward, and the world agreed."
  ];

  const FELANI_INTRO = [
    "You are Felani.",
    "You draw the coin. It lands on F.",
    "There is no escort. There is a road, a guide, and a price.",
    "The same border. The same destination."
  ];

  const FELANI_BEATS = [
    {
      prompt: "When do you move?",
      options: [
        {
          label: "Before dawn",
          reply: "You move before the heat. The guide says BSF sleeps at dawn. The guide is wrong."
        },
        {
          label: "After dark",
          reply: "You move under cover of night. The guide says BSF cannot see in the dark. The guide is wrong."
        }
      ]
    },
    {
      prompt: "At the checkpoint, what do you do?",
      options: [
        {
          label: "Pay the guide everything you have",
          reply: "You hand over everything. The guide nods. He has already been paid — by them."
        },
        {
          label: "Keep your money and trust the route",
          reply: "You keep your money. The guide shrugs. He has already been paid — by them."
        }
      ]
    },
    {
      prompt: "They are on the road ahead. What do you do?",
      options: [
        {
          label: "Run",
          reply: "You run. The road is long and open. They do not need to run."
        },
        {
          label: "Hide",
          reply: "You hide. The scrub is thin and the moon is up. They do not need to look hard."
        }
      ]
    }
  ];

  const ESCAPE_LINES = [
    "A fuel truck stalls on the shoulder. The men turn to look.",
    "You are over the line before anyone turns back.",
    "You were not braver. You were not smarter. The coin was kind, once."
  ];

  const DEATH_LINES = [
    "You are left where you fall, at the border.",
    "The border is the same border Hasina crossed. The gate is the same gate.",
    "You made three choices. None of them reached the coin."
  ];

  const END_LINES = [
    "Same border.",
    "Same destination.",
    "Hasina made no choices that mattered.",
    "Felani made three. They changed nothing.",
    "The coin decided before either of them moved."
  ];

  const STAT_LINE =
    "In 2023, at least 8,565 people died on migration routes worldwide — the highest number on record. " +
    "(IOM Missing Migrants Project)";

  const CLOSING = "You can draw again. The coin will be the same coin.";

  // ---------- State ----------

  let state;

  function freshState() {
    return {
      felaniBeat: 0,
      choices: [],
      outcomeShown: false,
      escaped: false
    };
  }

  // ---------- DOM helpers ----------

  const $ = (id) => document.getElementById(id);

  const screens = {
    title:  $('screen-title'),
    hasina: $('screen-hasina'),
    felani: $('screen-felani'),
    end:    $('screen-end')
  };

  function show(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function appendLine(container, text, cls = 'line', delayMs = 0) {
    const p = document.createElement('p');
    p.className = cls;
    p.textContent = text;
    p.style.animationDelay = delayMs + 'ms';
    container.appendChild(p);
    return p;
  }

  function appendLines(container, lines, cls = 'line', baseDelay = 0, stagger = 450) {
    lines.forEach((text, i) => {
      appendLine(container, text, cls, baseDelay + i * stagger);
    });
  }

  // ---------- Screens ----------

  function renderHasina() {
    const log = $('hasina-log');
    log.innerHTML = '';
    appendLines(log, HASINA_LINES);
  }

  function renderFelani() {
    const log = $('felani-log');
    const choicesEl = $('felani-choices');

    if (state.felaniBeat === 0) {
      appendLines(log, FELANI_INTRO);
    }

    if (state.felaniBeat < FELANI_BEATS.length) {
      const beat = FELANI_BEATS[state.felaniBeat];
      appendLine(log, beat.prompt, 'line prompt', 200);

      choicesEl.innerHTML = '';
      beat.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'choice';
        btn.textContent = opt.label;
        btn.style.animationDelay = (350 + i * 120) + 'ms';
        btn.addEventListener('click', () => onFelaniChoice(opt));
        choicesEl.appendChild(btn);
      });
      return;
    }

    if (!state.outcomeShown) {
      state.outcomeShown = true;
      state.escaped = Math.random() < 0.10;
      appendLines(log, state.escaped ? ESCAPE_LINES : DEATH_LINES, 'line', 300);
    }

    choicesEl.innerHTML = '';
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.textContent = 'See the reveal';
    btn.style.animationDelay = '900ms';
    btn.addEventListener('click', () => {
      renderEnd();
      show('end');
    });
    choicesEl.appendChild(btn);
  }

  function onFelaniChoice(opt) {
    const log = $('felani-log');
    const choicesEl = $('felani-choices');

    state.choices.push(opt.label);
    choicesEl.innerHTML = '';

    appendLine(log, opt.reply, 'line reply', 100);

    state.felaniBeat++;

    setTimeout(renderFelani, 1000);
  }

  function renderEnd() {
    const log = $('end-log');
    log.innerHTML = '';

    const lines = [...END_LINES];
    lines.push(
      state.escaped
        ? "You drew Felani. You survived — by chance, not by choice."
        : "You drew Felani. You did not survive."
    );

    appendLines(log, lines);

    const statDelay = lines.length * 450 + 200;
    appendLine(log, STAT_LINE, 'line stat', statDelay);
    appendLine(log, CLOSING, 'line closing', statDelay + 500);
  }

  // ---------- Wiring ----------

  function start() {
    state = freshState();
    renderHasina();
    show('hasina');
  }

  function toFelani() {
    renderFelani();
    show('felani');
  }

  function restart() {
    state = freshState();
    $('hasina-log').innerHTML = '';
    $('felani-log').innerHTML = '';
    $('felani-choices').innerHTML = '';
    $('end-log').innerHTML = '';
    show('title');
  }

  function init() {
    state = freshState();
    $('start-btn').addEventListener('click', start);
    $('to-felani-btn').addEventListener('click', toFelani);
    $('restart-btn').addEventListener('click', restart);
  }

  document.addEventListener('DOMContentLoaded', init);
})();