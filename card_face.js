"use strict";
//What a card looks like. Used by the table (game.js) and by the rules summary (rules.js),
//so a card in the rules is drawn exactly like the real thing. Styles live in table.css.

const CARD_INFO = {
  f: { name: "Freeze", glyph: "❄︎", sub: "Freeze" },
  s: { name: "Second Chance", glyph: "♥︎", sub: "2nd chance" },
  d: { name: "Draw Three", glyph: "D3", sub: "Draw three" },
};

//the card takes its size from the --w of whatever it is put into
function make_card(code, face_down) {
  const el = document.createElement("div");
  el.className = "card";
  el.dataset.code = code;
  const inner = document.createElement("div");
  inner.className = "card-inner";
  const front = document.createElement("div");
  front.className = "face front";
  const back = document.createElement("div");
  back.className = "face back";
  back.textContent = "6+";

  let corner = code, big = code, sub = "";
  if (CARD_INFO[code]) {
    el.classList.add("t-" + code);
    corner = big = CARD_INFO[code].glyph;
    sub = CARD_INFO[code].sub;
  } else if (code.startsWith("+") || code === "x2") {
    el.classList.add("t-mod");
    sub = code === "x2" ? "double" : "bonus";
  } else {
    el.classList.add("t-num");
    //each number gets its own colour so duplicates are easy to spot across the table
    el.style.setProperty("--c", `hsl(${(+code * 137) % 360}, 72%, 30%)`);
  }
  for (const [cls, text] of [["corner", corner], ["big", big], ["sub", sub]]) {
    const span = document.createElement("span");
    span.className = cls;
    span.textContent = text;
    front.appendChild(span);
  }
  if (big.length > 2) {
    front.querySelector(".big").style.fontSize = "0.72em";
  }

  inner.appendChild(front);
  inner.appendChild(back);
  el.appendChild(inner);
  if (face_down) {
    el.classList.add("down");
  }
  return el;
}
