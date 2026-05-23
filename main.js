const plrsBtn = document.createElement("button");
plrsBtn.innerText = "Enter";
let plrsIn = document.createElement("input");
plrsIn.placeholder = "Num";
plrsIn.type = "number";
plrsIn.min = "1";
plrsIn.max = "100";

let cards = null;
let currentPlrIdx = 0;

// cat /ᐠ｡‸｡ᐟ\

let choiseBtn0 = document.createElement("button");
let choiseBtn1 = document.createElement("button");
let rollBtn = document.createElement("button");
rollBtn.innerText = "Roll";
rollBtn.className = "btn-roll";
let skipBtn = document.createElement("button");
skipBtn.innerText = "Skip";
skipBtn.className = "btn-roll";
skipBtn.style.display = "none";

let restartBtn = document.createElement("button");
restartBtn.innerText = "Start new game";

renderPlayersChoise();

function createCards(size) {
  return new Array(size).fill(null).map(() => {
    return new Array(12).fill(null).map((_, index) => {
      return [index + 1, true];
    });
  });
}

// cat  ᓚ₍ ^. .^₎

function renderPlayersChoise() {
  let plrsEl = document.querySelector("#players-input");
  plrsEl.innerHTML = "";
  const title = document.createElement("h1");
  title.innerText = "Enter number of players";
  plrsEl.append(title);
  plrsEl.append(plrsIn, plrsBtn);
}

plrsBtn.addEventListener("click", () => {
  let size = Number(plrsIn.value);
  if (size < 1) return;
  cards = createCards(size);
  renderTurn();
  renderCards();
});

function renderTurn() {
  // clear prev render
  const plrsEl = document.querySelector("#players-input");
  plrsEl.innerHTML = "";

  // rendering
  const turnTitle = document.createElement("h2");
  turnTitle.innerText = `Player ${currentPlrIdx + 1} Turn`;
  turnTitle.style.color = "white";
  turnTitle.style.margin = "0";

  choiseBtn0.innerText = "O_o";
  choiseBtn1.innerText = "o_O";
  choiseBtn0.className = "btn-choice";
  choiseBtn1.className = "btn-choice";
  choiseBtn0.disabled = true;
  choiseBtn1.disabled = true;

  let choice = document.querySelector("#choice");
  choice.innerHTML = "";

  choice.append(turnTitle, choiseBtn0, choiseBtn1, rollBtn, skipBtn);
}

// cat ≽^•⩊•^≼

rollBtn.addEventListener("click", () => {
  let d1 = rollDice();
  let d2 = rollDice();
  choiseBtn0.numbers = [d1, d2];
  choiseBtn1.numbers = [d1 + d2];
  choiseBtn0.innerText = d1 + ", " + d2;
  choiseBtn1.innerText = d1 + d2;
  choiseBtn0.disabled = isOptionClosed(choiseBtn0.numbers);
  choiseBtn1.disabled = isOptionClosed(choiseBtn1.numbers);

  if (choiseBtn0.disabled && choiseBtn1.disabled) {
    rollBtn.style.display = "none";
    skipBtn.style.display = "inline-block";
  } else {
    rollBtn.disabled = true;
  }
});

skipBtn.addEventListener("click", () => {
  currentPlrIdx = (currentPlrIdx + 1) % cards.length;
  skipBtn.style.display = "none";
  rollBtn.style.display = "inline-block";
  rollBtn.disabled = false;

  renderTurn();
  renderCards();
});

choiseBtn0.addEventListener("click", () => {
  removeCards(choiseBtn0.numbers);
});

choiseBtn1.addEventListener("click", () => {
  removeCards(choiseBtn1.numbers);
});

function renderCards() {
  let cardsEl = document.querySelector("#cards");
  cardsEl.innerHTML = "";

  cards.map((players, index) => {
    let plrsDiv = document.createElement("div");
    plrsDiv.className = "player-row";

    if (index === currentPlrIdx) {
      plrsDiv.classList.add("active-player");
      setTimeout(() => {
        plrsDiv.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }

    players.map(([num, isVisible]) => {
      let div = document.createElement("div");
      div.innerText = num;

      if (isVisible === false) {
        div.classList.add("card-closed");
      }
      plrsDiv.appendChild(div);
    });

    cardsEl.appendChild(plrsDiv);
  });
}

// cat ₍^. .^₎⟆

function removeCards(cardsToRemove) {
  let playerToUpdate = cards[currentPlrIdx];

  playerToUpdate.map((card) => {
    let cardNum = card[0];

    if (cardsToRemove.includes(cardNum)) {
      card[1] = false;
    }
  });

  if (isWin()) {
    win(currentPlrIdx);
    return;
  }

  currentPlrIdx = (currentPlrIdx + 1) % cards.length;

  skipBtn.style.display = "none";
  rollBtn.style.display = "inline-block";
  rollBtn.disabled = false;

  renderTurn();
  renderCards();
}

// cat ฅ^•ﻌ•^ฅ

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function isOptionClosed(numbers) {
  let playerToUpdate = cards[currentPlrIdx];

  return numbers.some((num) => {
    let card = playerToUpdate.find((c) => c[0] === num);
    return card && card[1] === false;
  });
}

function isWin() {
  let playerToCheck = cards[currentPlrIdx];
  return playerToCheck.every((card) => card[1] === false);
}

function win(winnerIdx) {
  let plrsEl = document.querySelector("#players-input");
  let choice = document.querySelector("#choice");
  let cardsEl = document.querySelector("#cards");

  plrsEl.innerHTML = "";
  choice.innerHTML = "";
  cardsEl.innerHTML = "";

  const winTitle = document.createElement("h1");
  winTitle.innerText = `🎉 Player ${winnerIdx + 1} Wins! 🎉`;
  restartBtn.className = "btn-restart";
  choice.append(winTitle, restartBtn);
}

restartBtn.addEventListener("click", () => {
  cards = null;
  currentPlrIdx = 0;
  let choice = document.querySelector("#choice");
  choice.innerHTML = "";
  rollBtn.innerText = "Roll";
  rollBtn.disabled = false;
  renderPlayersChoise();
});
