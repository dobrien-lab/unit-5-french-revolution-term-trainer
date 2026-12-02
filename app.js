const terms = [
  {
    id: "old-regime", name: "Old Regime", initials: "OR", phase: "background", phaseLabel: "Causes & 1789", date: "Before 1789", skill: 1,
    sketch: "France’s political and social system before the Revolution, built around absolute monarchy, legal privilege, and the Three Estates.",
    meaning: "The pre-revolutionary order in which the clergy and nobility held privileges while the Third Estate carried most taxes.",
    significance: "Its unequal privileges, tax burdens, debt, and food crisis produced many of the grievances that drove the Revolution.",
    connection: "Use it to analyze how political, social, and economic causes overlapped—but did not affect every part of the Third Estate in the same way.",
    sentence: "The Old Regime faced a legitimacy crisis because privileged estates resisted tax reform while commoners carried an unequal burden.",
    memory: "Old Regime = the old rules: monarchy, estates, privilege, and unequal taxation."
  },
  {
    id: "estates-general", name: "Estates-General", initials: "EG", phase: "background", phaseLabel: "Causes & 1789", date: "May 1789", skill: 1,
    sketch: "The representative assembly of France’s three estates, summoned by Louis XVI during the financial crisis.",
    meaning: "A body with delegates from the clergy, nobility, and Third Estate; traditionally, each estate cast one vote.",
    significance: "The dispute over voting by estate or by head exposed the political inequality of the Old Regime and opened the Revolution.",
    connection: "It reveals both the shared grievances of the Third Estate and the conflict between privileged orders and a nation demanding representation.",
    sentence: "When the Estates-General met in 1789, the Third Estate demanded voting by head so its larger number of delegates would matter.",
    memory: "Three estates met; the voting rules became the first great showdown."
  },
  {
    id: "national-assembly", name: "National Assembly", initials: "NA", phase: "background", phaseLabel: "Causes & 1789", date: "June 17, 1789", skill: 2,
    sketch: "The representative body formed when Third Estate deputies and allies claimed the right to speak for the French nation.",
    meaning: "An assembly created by delegates who broke from the Estates-General and began writing a constitution.",
    significance: "It shifted the source of political authority from the king and separate estates toward the nation and its representatives.",
    connection: "It shows that the Revolution of 1789 involved political action by educated deputies as well as pressure from crowds and peasants.",
    sentence: "The National Assembly challenged royal authority by declaring that legitimate government must represent the nation.",
    memory: "Estates-General divided France; the National Assembly claimed to unite the nation."
  },
  {
    id: "tennis-court-oath", name: "Tennis Court Oath", initials: "TC", phase: "background", phaseLabel: "Causes & 1789", date: "June 20, 1789", skill: 2,
    sketch: "A promise by National Assembly deputies not to separate until France had a written constitution.",
    meaning: "An oath taken in an indoor tennis court after deputies found their usual meeting hall closed.",
    significance: "It turned a dispute over meeting rules into an organized challenge to royal power and a commitment to constitutional government.",
    connection: "It is a key political event of 1789 and an early example of collective resistance to the Old Regime.",
    sentence: "Through the Tennis Court Oath, the deputies pledged to remain united until they had created a constitution for France.",
    memory: "Locked out, they stayed together: no constitution, no separation."
  },
  {
    id: "bastille", name: "Bastille", initials: "B", phase: "background", phaseLabel: "Causes & 1789", date: "July 14, 1789", skill: 2,
    sketch: "A Paris fortress-prison attacked by a crowd seeking weapons and gunpowder during a royal military crisis.",
    meaning: "A prison and armory that symbolized arbitrary royal power, even though only seven prisoners were held there that day.",
    significance: "Its fall demonstrated the power of the Paris crowd, weakened the king’s position, and became an enduring symbol of revolution.",
    connection: "It supports the argument that 1789 was not only an elite debate; ordinary people used direct action to shape events.",
    sentence: "The storming of the Bastille turned popular fear into revolutionary action and forced the monarchy to retreat.",
    memory: "Bastille = symbol, gunpowder, Paris crowd, July 14."
  },
  {
    id: "great-fear", name: "Great Fear", initials: "GF", phase: "background", phaseLabel: "Causes & 1789", date: "Summer 1789", skill: 2,
    sketch: "A wave of rural panic and peasant revolt driven by rumors of attacks, hunger, and anger at feudal dues.",
    meaning: "Peasants armed themselves, attacked some manor houses, and destroyed records of feudal obligations.",
    significance: "Rural unrest pressured the National Assembly to abolish many feudal privileges in the August Decrees.",
    connection: "It shows the Revolution’s broad social reach and the distinct rural grievances of peasants within the Third Estate.",
    sentence: "During the Great Fear, peasants attacked symbols and records of feudal power, pushing the Revolution into the countryside.",
    memory: "Great Fear = rumor plus hunger plus peasant revolt."
  },
  {
    id: "legislative-assembly", name: "Legislative Assembly", initials: "LA", phase: "moderate", phaseLabel: "Moderate phase", date: "1791–1792", skill: 4,
    sketch: "The elected lawmaking body that governed under France’s short-lived constitutional monarchy.",
    meaning: "The legislature created by the Constitution of 1791, with the king remaining as a limited monarch.",
    significance: "War, food shortages, political factions, and distrust of Louis XVI destabilized it and helped end the moderate phase.",
    connection: "Use it to evaluate both the achievement of constitutional government and the problems that caused moderate rule to collapse.",
    sentence: "The Legislative Assembly could not stabilize the constitutional monarchy as war and suspicion of the king intensified.",
    memory: "Legislative Assembly = constitutional monarchy under pressure."
  },
  {
    id: "emigre", name: "Émigré", initials: "É", phase: "moderate", phaseLabel: "Moderate phase", date: "1789 onward", skill: 4,
    sketch: "A person—often a noble, royalist, or clergy member—who fled revolutionary France.",
    meaning: "A political exile who left France and sometimes worked from abroad to restore the monarchy or reverse revolutionary change.",
    significance: "Émigré activity increased fears of foreign invasion and counterrevolution, making compromise more difficult.",
    connection: "The term helps explain why moderates faced growing distrust, polarization, and pressure from both the right and the left.",
    sentence: "Royalist émigrés urged foreign rulers to intervene against the French Revolution.",
    memory: "Émigré = emigrated enemy in the eyes of many revolutionaries."
  },
  {
    id: "sans-culotte", name: "Sans-culotte", initials: "SC", phase: "radical", phaseLabel: "Radical phase", date: "1792–1794", skill: 3,
    sketch: "A militant urban worker or shopkeeper identified with long trousers rather than aristocratic knee breeches.",
    meaning: "A member of the Parisian popular movement that pressed for a republic, price controls, and stronger action against enemies.",
    significance: "Sans-culottes pushed the Revolution leftward and gave radical leaders powerful street-level support.",
    connection: "They help locate popular radicalism on the political spectrum and show how social pressure influenced national politics.",
    sentence: "The sans-culottes demanded stronger economic controls and more radical action than many middle-class deputies favored.",
    memory: "Without knee breeches, but not without political power."
  },
  {
    id: "national-convention", name: "National Convention", initials: "NC", phase: "radical", phaseLabel: "Radical phase", date: "1792–1795", skill: 5,
    sketch: "The elected assembly that abolished the monarchy, created a republic, and governed during the radical Revolution.",
    meaning: "France’s republican legislature after the fall of the constitutional monarchy.",
    significance: "It tried and executed Louis XVI, fought foreign and civil wars, and authorized emergency rule during the Terror.",
    connection: "Use it to distinguish the radical republic from the earlier constitutional monarchy and to judge the choices made under crisis.",
    sentence: "The National Convention declared France a republic and placed the former king on trial.",
    memory: "Convention = republic, king’s trial, war, and Terror."
  },
  {
    id: "jacobin", name: "Jacobin", initials: "J", phase: "radical", phaseLabel: "Radical phase", date: "1793–1794", skill: 3,
    sketch: "A member of the influential political club associated with the Revolution’s radical republican phase.",
    meaning: "A revolutionary activist; during the Terror, Jacobin leaders such as Robespierre supported centralized emergency measures.",
    significance: "Jacobins argued that a republic surrounded by enemies required exceptional force, creating a conflict between security and liberty.",
    connection: "The Jacobins represent the radical left of the revolutionary political spectrum in the unit’s simplified model.",
    sentence: "Jacobin leaders defended emergency policies as necessary to save the republic from invasion and counterrevolution.",
    memory: "Jacobin = radical republican club, not a branch of government."
  },
  {
    id: "guillotine", name: "Guillotine", initials: "G", phase: "radical", phaseLabel: "Radical phase", date: "1792–1794", skill: 5,
    sketch: "A mechanical beheading device adopted as a uniform method of execution during the Revolution.",
    meaning: "A device intended to make capital punishment quick and equal across social classes.",
    significance: "Frequent public executions made it the most powerful visual symbol of the Reign of Terror.",
    connection: "It raises the central question of whether revolutionary equality and justice were betrayed by state violence.",
    sentence: "Although the guillotine was presented as an equal method of execution, it became a symbol of the Terror’s violence.",
    memory: "Designed for equal punishment; remembered as the Terror’s symbol."
  },
  {
    id: "reign-of-terror", name: "Reign of Terror", initials: "RT", phase: "radical", phaseLabel: "Radical phase", date: "1793–1794", skill: 5,
    sketch: "The radical emergency phase in which revolutionary authorities used surveillance, trials, and executions against suspected enemies.",
    meaning: "A period dominated by the Committee of Public Safety while France faced foreign war, civil revolt, and political struggle.",
    significance: "It mobilized France and defended the republic, but its coercion and executions deeply conflicted with ideals of liberty and legal rights.",
    connection: "This term is the heart of the debate over whether the radical Revolution protected or betrayed the ideals of 1789.",
    sentence: "The Reign of Terror defended the republic in a moment of crisis but violated many of the rights the Revolution had proclaimed.",
    memory: "Emergency defense and revolutionary betrayal belong in the same evaluation."
  },
  {
    id: "coup-detat", name: "Coup d’état", initials: "CD", phase: "napoleon", phaseLabel: "Napoleon", date: "November 1799", skill: 6,
    sketch: "A sudden, usually illegal seizure of government power—literally a ‘blow against the state.’",
    meaning: "The overthrow or replacement of a government by a small group using force, threat, or political maneuver.",
    significance: "Napoleon’s coup of 18 Brumaire ended the Directory and established the Consulate, beginning his rule.",
    connection: "It helps explain Napoleon’s rise: military reputation, weak government, elite support, and a promise of order.",
    sentence: "Napoleon used the coup d’état of 18 Brumaire to replace the Directory with the Consulate.",
    memory: "Coup d’état = a fast blow that changes who controls the state."
  },
  {
    id: "plebiscite", name: "Plebiscite", initials: "P", phase: "napoleon", phaseLabel: "Napoleon", date: "Napoleonic era", skill: 6,
    sketch: "A direct vote in which citizens approve or reject a proposal, constitution, or ruler.",
    meaning: "A yes-or-no vote of the people rather than a decision made only by representatives.",
    significance: "Napoleon used plebiscites to claim popular legitimacy, though voting took place within an authoritarian political system.",
    connection: "It complicates the evaluation of Napoleon: he appealed to popular sovereignty while concentrating power in his own hands.",
    sentence: "Napoleon used a plebiscite to present his new constitution as the choice of the French people.",
    memory: "People vote, but ask who wrote the question and controlled the process."
  },
  {
    id: "lycee", name: "Lycée", initials: "L", phase: "napoleon", phaseLabel: "Napoleon", date: "Established 1802", skill: 6,
    sketch: "A state-run secondary school created under Napoleon to educate future officials and military officers.",
    meaning: "Part of a centralized education system designed to train talented boys for service to the state.",
    significance: "Lycées promoted order, standardized learning, and advancement by ability, but mainly served male students and state needs.",
    connection: "They are evidence for both Napoleon’s reforming achievements and the centralized, disciplined character of his rule.",
    sentence: "Napoleon founded the lycée system to prepare educated officials and officers for a centralized state.",
    memory: "Lycée = Napoleon’s state secondary school."
  },
  {
    id: "concordat", name: "Concordat", initials: "C", phase: "napoleon", phaseLabel: "Napoleon", date: "1801", skill: 6,
    sketch: "An agreement between Napoleon and Pope Pius VII that repaired relations between France and the Catholic Church.",
    meaning: "A church-state settlement that restored public Catholic worship while keeping the Church under important state controls.",
    significance: "It reduced religious conflict without restoring the Church’s pre-revolutionary lands or political independence.",
    connection: "It shows Napoleon consolidating power through compromise: preserving key revolutionary changes while restoring social peace.",
    sentence: "The Concordat of 1801 reconciled many Catholics to Napoleon’s government without returning France to the Old Regime.",
    memory: "Concordat = church-state agreement and political compromise."
  },
  {
    id: "napoleonic-code", name: "Napoleonic Code", initials: "NC", phase: "napoleon", phaseLabel: "Napoleon", date: "1804", skill: 8,
    sketch: "A unified civil law code that replaced many local legal systems across France.",
    meaning: "A comprehensive code protecting legal equality for men, property rights, and secular authority.",
    significance: "It preserved major revolutionary reforms and spread them abroad, while strengthening patriarchal authority and limiting women’s rights.",
    connection: "The code helps explain how Napoleon carried revolutionary legal ideas across Europe even while ruling as an emperor.",
    sentence: "The Napoleonic Code spread equality before the law for men but reduced the legal independence of women.",
    memory: "Uniform law and male legal equality—with serious limits."
  },
  {
    id: "trafalgar", name: "Battle of Trafalgar", initials: "BT", phase: "napoleon", phaseLabel: "Napoleon", date: "October 21, 1805", skill: 7,
    sketch: "The decisive British naval victory over the combined French and Spanish fleets off the coast of Spain.",
    meaning: "A major sea battle won by Admiral Horatio Nelson’s Royal Navy during the Napoleonic Wars.",
    significance: "It secured British naval dominance and ended Napoleon’s realistic hope of invading Britain, forcing him toward continental strategies.",
    connection: "It is an early sign of the limits on Napoleon’s power and helps explain why Britain remained the center of resistance to his empire.",
    sentence: "After the Battle of Trafalgar, Napoleon could dominate much of continental Europe but not the seas controlled by Britain.",
    memory: "Trafalgar = Britain rules the sea; invasion plan ends."
  }
];

const phaseMeta = {
  background: { label: "Causes & 1789", icon: "1789" },
  moderate: { label: "Moderate phase", icon: "M" },
  radical: { label: "Radical phase", icon: "R" },
  napoleon: { label: "Napoleon", icon: "N" }
};

const state = {
  filter: "all",
  search: "",
  focus: "mixed",
  questions: [],
  current: 0,
  score: 0,
  answered: false
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[character]);
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderCards() {
  const query = state.search.trim().toLocaleLowerCase();
  const visible = terms.filter((term) => {
    const matchesPhase = state.filter === "all" || term.phase === state.filter;
    const haystack = [term.name, term.phaseLabel, term.date, term.sketch, term.meaning, term.significance, term.connection, term.sentence].join(" ").toLocaleLowerCase();
    return matchesPhase && (!query || haystack.includes(query));
  });

  $("#card-grid").innerHTML = visible.map((term) => `
    <article class="term-card" data-phase="${escapeHtml(term.phase)}">
      <div class="card-top">
        <div class="portrait" aria-hidden="true">${escapeHtml(term.initials)}</div>
        <span class="card-date">${escapeHtml(term.date)}</span>
        <span class="category-tag">${escapeHtml(term.phaseLabel)}</span>
      </div>
      <div class="card-body">
        <h3>${escapeHtml(term.name)}</h3>
        <p class="card-subtitle">Proficiency ${term.skill}</p>
        <p class="sketch">${escapeHtml(term.sketch)}</p>
        <dl class="fact-list">
          <div class="fact meaning"><span class="fact-icon" aria-hidden="true">M</span><div><dt>Meaning</dt><dd>${escapeHtml(term.meaning)}</dd></div></div>
          <div class="fact significance"><span class="fact-icon" aria-hidden="true">W</span><div><dt>Why it matters</dt><dd>${escapeHtml(term.significance)}</dd></div></div>
          <div class="fact skill"><span class="fact-icon" aria-hidden="true">${term.skill}</span><div><dt>Skill link</dt><dd>${escapeHtml(term.connection)}</dd></div></div>
        </dl>
        <button class="details-button" type="button" data-term="${escapeHtml(term.id)}">Open study note</button>
      </div>
    </article>
  `).join("");

  $("#result-count").textContent = `${visible.length} ${visible.length === 1 ? "card" : "cards"} shown`;
  $("#empty-state").hidden = visible.length !== 0;
  $$(".details-button").forEach((button) => button.addEventListener("click", () => openDetails(button.dataset.term)));
}

function openDetails(id) {
  const term = terms.find((item) => item.id === id);
  if (!term) return;
  $("#dialog-content").innerHTML = `
    <div class="dialog-hero" data-phase="${escapeHtml(term.phase)}">
      <div class="portrait" aria-hidden="true">${escapeHtml(term.initials)}</div>
      <p>${escapeHtml(term.date)} · ${escapeHtml(term.phaseLabel)}</p>
      <h2 id="dialog-title">${escapeHtml(term.name)}</h2>
    </div>
    <div class="dialog-body">
      <p class="dialog-sketch">${escapeHtml(term.sketch)}</p>
      <dl class="fact-list">
        <div class="fact meaning"><span class="fact-icon" aria-hidden="true">M</span><div><dt>Meaning</dt><dd>${escapeHtml(term.meaning)}</dd></div></div>
        <div class="fact significance"><span class="fact-icon" aria-hidden="true">W</span><div><dt>Why it matters</dt><dd>${escapeHtml(term.significance)}</dd></div></div>
        <div class="fact skill"><span class="fact-icon" aria-hidden="true">${term.skill}</span><div><dt>Proficiency ${term.skill} connection</dt><dd>${escapeHtml(term.connection)}</dd></div></div>
      </dl>
      <div class="sentence-model"><strong>Use it in a sentence</strong><p>${escapeHtml(term.sentence)}</p></div>
      <div class="remember-box"><strong>Memory hook</strong><p>${escapeHtml(term.memory)}</p></div>
    </div>
  `;
  $("#detail-dialog").showModal();
}

function switchView(view) {
  const isStudy = view === "study";
  $("#study-view").hidden = !isStudy;
  $("#train-view").hidden = isStudy;
  $("#study-view").classList.toggle("is-visible", isStudy);
  $("#train-view").classList.toggle("is-visible", !isStudy);
  $$(".nav-tab").forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (!isStudy) updateBestScore();
  document.querySelector("main").scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildQuestion(term, type) {
  const types = type === "mixed" ? ["meaning", "significance", "timeline", "connection"] : [type];
  const selectedType = types[Math.floor(Math.random() * types.length)];
  const content = {
    meaning: { label: "Match the meaning", text: `Which term matches this definition?\n${term.meaning}` },
    significance: { label: "Why it matters", text: `Which term best matches this historical importance?\n${term.significance}` },
    timeline: { label: "Place it in context", text: `Which term belongs with this date or period?\n${term.date}` },
    connection: { label: `Proficiency ${term.skill}`, text: `Which term best supports this unit-skill connection?\n${term.connection}` }
  }[selectedType];

  const distractorPool = shuffle(terms.filter((candidate) => candidate.id !== term.id));
  const distractors = distractorPool.slice(0, 3);
  return {
    term,
    type: selectedType,
    label: content.label,
    text: content.text,
    options: shuffle([term, ...distractors])
  };
}

function startRound() {
  const selectedTerms = shuffle(terms).slice(0, 10);
  state.questions = selectedTerms.map((term) => buildQuestion(term, state.focus));
  state.current = 0;
  state.score = 0;
  state.answered = false;
  $("#quiz-welcome").hidden = true;
  $("#round-summary").hidden = true;
  $("#quiz-card").hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const question = state.questions[state.current];
  state.answered = false;
  $("#question-number").textContent = `Question ${state.current + 1} of 10`;
  $("#score-label").textContent = `Score: ${state.score}`;
  $("#progress-bar").style.width = `${state.current * 10}%`;
  $(".progress-track").setAttribute("aria-valuenow", String(state.current));
  $("#question-type").textContent = question.label;
  const [questionLead, questionDetail] = question.text.split("\n");
  $("#question-text").innerHTML = `${escapeHtml(questionLead)}<span>${escapeHtml(questionDetail)}</span>`;
  $("#quiz-marker").textContent = phaseMeta[question.term.phase].icon;
  $("#quiz-marker").dataset.phase = question.term.phase;
  $("#answer-grid").innerHTML = question.options.map((option) => `
    <button class="answer-button" type="button" data-answer="${escapeHtml(option.id)}">${escapeHtml(option.name)}</button>
  `).join("");
  $("#feedback").hidden = true;
  $("#next-question").hidden = true;
  $$(".answer-button").forEach((button) => button.addEventListener("click", () => answerQuestion(button)));
}

function answerQuestion(button) {
  if (state.answered) return;
  state.answered = true;
  const question = state.questions[state.current];
  const correct = button.dataset.answer === question.term.id;
  if (correct) state.score += 1;

  $$(".answer-button").forEach((option) => {
    option.disabled = true;
    if (option.dataset.answer === question.term.id) option.classList.add("correct");
  });
  if (!correct) button.classList.add("incorrect");

  $("#score-label").textContent = `Score: ${state.score}`;
  $("#feedback").innerHTML = `
    <strong>${correct ? "Correct." : `Not quite—the answer is ${escapeHtml(question.term.name)}.`}</strong>
    <p>${escapeHtml(question.term.memory)} ${escapeHtml(question.term.significance)}</p>
  `;
  $("#feedback").hidden = false;
  $("#next-question").textContent = state.current === 9 ? "See results" : "Next question";
  $("#next-question").hidden = false;
  $("#next-question").focus();
}

function nextQuestion() {
  if (!state.answered) return;
  if (state.current < 9) {
    state.current += 1;
    renderQuestion();
  } else {
    finishRound();
  }
}

function finishRound() {
  const previousBest = Number(localStorage.getItem("unit5-vocab-best") || 0);
  if (state.score > previousBest) localStorage.setItem("unit5-vocab-best", String(state.score));
  $("#quiz-card").hidden = true;
  $("#round-summary").hidden = false;
  $("#progress-bar").style.width = "100%";
  $(".progress-track").setAttribute("aria-valuenow", "10");
  $("#question-number").textContent = "Round complete";
  $("#summary-score").textContent = `${state.score}/10`;
  const result = state.score >= 9
    ? ["Excellent recall", "You can define the terms and connect them to the unit’s larger arguments."]
    : state.score >= 7
      ? ["Strong round", "Review the explanations you missed, then try a focused round."]
      : state.score >= 5
        ? ["Good foundation", "Return to the cards and focus on why each term matters, not only its definition."]
        : ["Keep building", "Study one historical phase at a time, then return for another round."];
  $("#summary-title").textContent = result[0];
  $("#summary-copy").textContent = result[1];
  updateBestScore();
}

function updateBestScore() {
  $("#best-score").textContent = `${Number(localStorage.getItem("unit5-vocab-best") || 0)}/10`;
}

function initialize() {
  renderCards();
  updateBestScore();

  $$(".nav-tab").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.view)));
  $$(".filter").forEach((button) => button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    $$(".filter").forEach((item) => item.classList.toggle("is-active", item === button));
    renderCards();
  }));
  $("#search").addEventListener("input", (event) => {
    state.search = event.target.value;
    renderCards();
  });

  $$(".focus").forEach((button) => button.addEventListener("click", () => {
    state.focus = button.dataset.focus;
    $$(".focus").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-checked", String(active));
    });
    $("#welcome-start").textContent = `Begin ${button.querySelector("b").textContent.toLocaleLowerCase()}`;
  }));

  $("#new-round").addEventListener("click", startRound);
  $("#welcome-start").addEventListener("click", startRound);
  $("#next-question").addEventListener("click", nextQuestion);
  $("#again").addEventListener("click", startRound);
  $("#review-cards").addEventListener("click", () => switchView("study"));
  $(".dialog-close").addEventListener("click", () => $("#detail-dialog").close());
  $("#detail-dialog").addEventListener("click", (event) => {
    if (event.target === $("#detail-dialog")) $("#detail-dialog").close();
  });
}

initialize();
