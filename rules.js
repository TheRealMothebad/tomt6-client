"use strict";
//The rules summary. The text lives here once and is rendered into every element with a
//[data-rules] attribute, so the server browser can show it inline while the waiting room and
//the table show the same thing over the page (#rules-overlay).
//Needs card_face.js for the example cards.

//a section is a heading plus any of: a lead line, bullets (which may contain <strong>),
//card rows (the example cards to draw, a title and the text) and a closing note
const RULES = [
  {
    heading: "Your turn",
    lead: "On your turn you do one of two things:",
    bullets: [
      "<strong>Draw</strong> the top card of the deck. Turn over a number you already have in front of you and you bust: you score nothing for the round.",
      "<strong>Fold</strong> to bank the points in front of you and sit out the rest of the round.",
    ],
  },
  {
    heading: "The cards",
    cards: [
      {
        codes: ["3", "7"],
        title: "Numbers, 0 to 12",
        text: "Worth what they say. The deck holds as many copies of a number as the number itself, so a 12 is far likelier to come back around than a 3.",
      },
      {
        codes: ["+6", "x2"],
        title: "+2 to +10 and x2",
        text: "Extra points, and x2 doubles your whole total. They can never bust you, and they do not count towards the seven.",
      },
      {
        codes: ["f"],
        title: "Freeze",
        text: "Whoever you play it on folds on the spot, keeping the points they already have.",
      },
      {
        codes: ["d"],
        title: "Draw Three",
        text: "That player draws three cards one after another, with no chance to stop.",
      },
      {
        codes: ["s"],
        title: "Second Chance",
        text: "Saves that player from their next bust. The duplicate is discarded instead.",
      },
    ],
    note: "An action card has to be played the moment you draw it, on any player still in the round — yourself included.",
  },
  {
    heading: "Ending a round",
    bullets: [
      "Turning over <strong>seven different numbers</strong> ends the round at once and earns you a 15 point bonus.",
      "Otherwise the round runs until nobody is left in it, once everyone has folded, been frozen or busted.",
      "Busting costs you the round. Folding and freezing keep what you have.",
      "The game ends after the first round in which someone reaches <strong>200 points</strong>, and the highest score wins.",
    ],
  },
];

function render_rules(container) {
  const root = document.createElement("div");
  root.className = "rules";

  for (const section of RULES) {
    const heading = document.createElement("h3");
    heading.textContent = section.heading;
    root.appendChild(heading);

    if (section.lead) {
      const lead = document.createElement("p");
      lead.className = "rules-lead";
      lead.textContent = section.lead;
      root.appendChild(lead);
    }

    if (section.bullets) {
      const list = document.createElement("ul");
      for (const bullet of section.bullets) {
        const item = document.createElement("li");
        //the only markup in the text is the <strong> around the name of a move
        item.innerHTML = bullet;
        list.appendChild(item);
      }
      root.appendChild(list);
    }

    if (section.cards) {
      const list = document.createElement("ul");
      list.className = "rules-cards";
      for (const card of section.cards) {
        const item = document.createElement("li");
        const art = document.createElement("div");
        art.className = "rules-art";
        for (const code of card.codes) {
          art.appendChild(make_card(code));
        }
        const copy = document.createElement("div");
        copy.className = "rules-copy";
        const title = document.createElement("strong");
        title.textContent = card.title;
        const text = document.createElement("span");
        text.textContent = card.text;
        copy.append(title, text);
        item.append(art, copy);
        list.appendChild(item);
      }
      root.appendChild(list);
    }

    if (section.note) {
      const note = document.createElement("p");
      note.className = "rules-note";
      note.textContent = section.note;
      root.appendChild(note);
    }
  }

  container.innerHTML = "";
  container.appendChild(root);
}

document.querySelectorAll("[data-rules]").forEach(render_rules);

// ---------- the overlay, on pages that have one ----------

function rules_open() {
  const overlay = document.getElementById("rules-overlay");
  return !!overlay && !overlay.hidden;
}

function toggle_rules(open) {
  const overlay = document.getElementById("rules-overlay");
  if (!overlay) {
    return;
  }
  if (open === undefined) {
    open = overlay.hidden;
  }
  overlay.hidden = !open;
  if (open) {
    overlay.querySelector(".rules-sheet").scrollTop = 0;
    const close = overlay.querySelector(".rules-close");
    if (close) {
      close.focus();
    }
  }
  for (const button of document.querySelectorAll(".rules-button")) {
    button.setAttribute("aria-expanded", String(open));
  }
}

const rules_overlay = document.getElementById("rules-overlay");
if (rules_overlay) {
  //clicking the backdrop, but not the sheet itself, closes it
  rules_overlay.addEventListener("click", (e) => {
    if (!e.target.closest(".rules-sheet") || e.target.closest(".rules-close")) {
      toggle_rules(false);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && rules_open()) {
      toggle_rules(false);
    }
  });
}
