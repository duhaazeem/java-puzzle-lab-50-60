const puzzles = [
    [50, "Last Ball", "Parity", "Take two balls from the bag. Put back a black ball if they match, or a white ball if they differ. Predict the last ball in each starting bag.",
        "Look at what happens to the number of white balls in each of the three moves.",
        "Taking two white balls removes two whites. The other moves preserve the white count. The last ball is white exactly when the starting white count is odd.", lastBall],
    [51, "Missing Number", "Running sum", "Here are 99 different numbers between 1 and 100, in a shuffled order. Find the gap using a running total.",
        "All 100 numbers would add to 5050. You only need to keep the last two digits as you add.",
        "Subtract the list total from 5050. With two-digit arithmetic, subtract its last two digits from 50 modulo 100. A result of 0 represents 100.", missingNumber],
    [52, "Counting Triangles", "Pattern counting", "The cluster starts with one small triangle. Each round adds a triangle across every exposed edge. Count the small triangles in the requested round.",
        "Compare the totals at rounds 1, 2, and 3. How do the increases change?",
        "Round n adds 3(n − 1) tiles for n ≥ 2. Adding those increases gives 1 + 3n(n − 1)/2.", countingTriangles],
    [53, "Fake-Coin Detection with a Spring Scale", "Binary search", "Seven coins weigh 10 g each. One weighs a different amount. Use the exact scale readings to identify the only remaining suspect in three weighings or fewer.",
        "Weigh half of the remaining suspects. If the reading equals 10 g per coin, the fake is elsewhere.",
        "Every weighing tells you whether the chosen group contains the fake. Splitting the suspects in half guarantees a one-coin result after at most three readings.", springScale],
    [54, "Cutting a Rectangular Board", "Divide and conquer", "Cut a 5 × 7 board into unit squares. Stack pieces to cut them in parallel. Each round makes one straight pass in one direction. Finish with the fewest rounds.",
        "Think about the longest piece left after a cut. Try to halve each dimension.",
        "Widths need at least ⌈log₂ 7⌉ = 3 vertical rounds. Heights need at least ⌈log₂ 5⌉ = 3 horizontal rounds. Halving reaches both lower bounds.", cuttingBoard],
    [55, "Odometer Puzzle", "Complement counting", "An odometer shows every six-digit string, including leading zeroes. Count the readings with at least one 1 and the total number of 1s across all readings.",
        "For the first count, start with readings that have no 1s. For the second, count each digit position on its own.",
        "There are 10⁶ − 9⁶ = 468,559 readings with at least one 1. Each of the six positions is a 1 in 100,000 readings, for 600,000 occurrences.", odometer],
    [56, "Lining Up Recruits", "Sorting and telescoping", "Swap two recruits at a time to minimize the sum of absolute gaps between neighbors. Also decide whether placing the tallest first and shortest last minimizes the sum of signed gaps.",
        "Absolute gaps measure distance. Signed gaps can cancel: (b − a) + (c − b) = c − a.",
        "Either height-sorted order achieves the smallest absolute sum, 191 − 159 = 32 cm. For signed gaps defined as next minus current, only the first and last heights survive. Tallest first and shortest last give the minimum.", recruits],
    [57, "Fibonacci’s Rabbits Problem", "Recurrence", "Start with one newborn pair. A pair first produces a new pair at the end of its second month and then once per month. No pairs die. Predict the population after month 12.",
        "The population from two months ago is now old enough to produce new pairs.",
        "The first two totals are 1 and 1 at months 0 and 1. Each later total is the sum of its two predecessors. Month 12 has 233 pairs.", rabbits],
    [58, "Sorting Once, Sorting Twice", "Order statistics", "Deal 52 cards into four rows. Sort the rows, then the columns, both ascending. Order equal ranks by clubs, diamonds, hearts, then spades. What is the worst-case number of swaps needed to sort the rows again?",
        "After row sorting, every entry in one column is at most its partner in the next column. What happens to that relation when both columns are independently sorted?",
        "Sorting neighboring columns preserves the comparison between their first-smallest entries, their second-smallest entries, and so on. Every row stays sorted. The worst-case number of swaps is zero.", sorting],
    [59, "Hats of Two Colors", "Inductive reasoning", "Twelve players wear black or white hats, with both colors present. They see the other hats and watch each silent lineup. Identify a rule that makes exactly the black-hat players step forward together.",
        "If you see no black hats, you know your own hat must be black. An empty first lineup rules out the one-black-hat case.",
        "In round k, step if you see k − 1 black hats and all earlier rounds were empty. The empty rounds have ruled out every smaller total. With k black hats, exactly those k players step.", hats],
    [60, "Squaring a Coin Triangle", "Geometric overlap", "The rows contain 1, 3, and 5 coins. Move coins to empty cells to make a filled 3 × 3 square. Try to reach it using the fewest moves.",
        "Put the square over as many coins as you can. The middle row already has the right length.",
        "Keep seven coins in place and move the two outer coins from the bottom row into the top row. In general, the minimum is ⌊n/2⌋ × ⌈n/2⌉. There is one optimal square for odd n, two for even n > 2, and three for n = 2.", coinTriangle]
];

const byId = id => document.getElementById(id);
const game = byId("game");
const list = byId("puzzle-list");
const storageKey = "puzzle-lab-50-60-solved";
let activeId = 50;
let solved = new Set();
try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(saved)) solved = new Set(saved.filter(id => puzzles.some(puzzle => puzzle[0] === id)));
} catch {
    // Private mode mein storage band ho tab bhi games chaltay hain.
}

// Hash se puzzle bookmark ho sakta hai aur browser ka Back button bhi kaam karta hai.
for (const [id, title] of puzzles) {
    const item = document.createElement("li");
    item.innerHTML = `<a href="#${id}" data-id="${id}"><span>${id}</span><span>${title}</span><span class="solved-mark"></span></a>`;
    list.append(item);
}
list.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || Number(link.dataset.id) !== activeId) return;
    event.preventDefault();
    focusGame();
});
window.addEventListener("hashchange", () => {
    openPuzzle();
    focusGame();
});

function focusGame() {
    byId("workbench").scrollIntoView({ block: "start" });
    byId("puzzle-title").focus({ preventScroll: true });
}

function openPuzzle() {
    const puzzle = puzzles.find(item => item[0] === Number(location.hash.slice(1))) || puzzles[0];
    const [id, title, topic, rules, hint, solution, play] = puzzle;
    activeId = id;
    document.title = `${id}. ${title} | Puzzle Lab`;
    byId("puzzle-topic").textContent = `Puzzle ${id} / ${topic}`;
    byId("puzzle-title").textContent = title;
    byId("puzzle-rules").textContent = rules;
    byId("hint-text").textContent = hint;
    byId("solution-text").textContent = solution;
    byId("hint").open = false;
    byId("solution").open = false;
    game.replaceChildren();
    message("Your result will appear here.");
    updateProgress();
    play();
}

function updateProgress() {
    byId("progress").value = solved.size;
    byId("progress-text").textContent = `${solved.size} of 11 solved`;
    for (const link of list.querySelectorAll("a")) {
        const id = Number(link.dataset.id);
        if (id === activeId) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
        link.querySelector(".solved-mark").textContent = solved.has(id) ? "✓" : "";
        link.setAttribute("aria-label", `Puzzle ${id}: ${link.children[1].textContent}${solved.has(id) ? ", solved" : ""}`);
    }
    byId("solution").hidden = !solved.has(activeId);
    const next = byId("next-puzzle");
    next.hidden = !solved.has(activeId) || activeId === 60;
    next.href = `#${activeId + 1}`;
}

function message(text, tone = "") {
    const feedback = byId("feedback");
    feedback.textContent = text;
    feedback.className = `feedback ${tone}`;
}

function win(text) {
    solved.add(activeId);
    try {
        localStorage.setItem(storageKey, JSON.stringify([...solved]));
    } catch {
        // Sirf save fail hota hai. Is visit ki progress phir bhi nazar aati hai.
    }
    updateProgress();
    message(text, "good");
}

// Number puzzles ke forms Enter se submit ho sakte hain.
function numberForm(fields, check) {
    const form = document.createElement("form");
    form.className = "answer";
    form.innerHTML = fields.map(label => `<label>${label}<input type="number" min="0" step="1" required></label>`).join("")
        + '<button class="primary">Check answer</button>';
    form.addEventListener("submit", event => {
        event.preventDefault();
        check([...form.querySelectorAll("input")].map(input => input.valueAsNumber));
    });
    game.append(form);
    return form;
}

function lastBall() {
    let black = 20;
    let white = 16;
    game.innerHTML = `
        <label>Practice bag <select id="bag-case"><option value="16">20 black, 16 white</option><option value="15">20 black, 15 white</option></select></label>
        <p id="bag-count"></p><div class="bag" id="bag" aria-hidden="true"></div>
        <div class="controls" id="ball-moves"><button data-pair="bb">Take two black</button><button data-pair="bw">Take one of each</button><button data-pair="ww">Take two white</button><button id="reset-bag">Reset bag</button></div>
        <form class="answer" id="ball-answer">
            <label>Last ball with 16 white<select required id="last-even"><option value="">Choose color</option><option value="0">Black</option><option value="1">White</option></select></label>
            <label>Last ball with 15 white<select required id="last-odd"><option value="">Choose color</option><option value="0">Black</option><option value="1">White</option></select></label>
            <button class="primary">Check predictions</button>
        </form>`;
    const buttons = [...game.querySelectorAll("[data-pair]")];
    function draw() {
        byId("bag-count").textContent = `${black} black · ${white} white${black + white === 1 ? " · last ball" : ""}`;
        byId("bag").innerHTML = '<span class="ball"></span>'.repeat(black) + '<span class="ball white"></span>'.repeat(white);
        buttons[0].disabled = black < 2;
        buttons[1].disabled = black < 1 || white < 1;
        buttons[2].disabled = white < 2;
    }
    function reset() {
        black = 20;
        white = Number(byId("bag-case").value);
        draw();
    }
    for (const button of buttons) button.onclick = () => {
        // Har move se total aik kam hota hai. Rang rule ke mutabiq update hotay hain.
        if (button.dataset.pair === "ww") {
            white -= 2;
            black++;
        } else {
            black--;
        }
        draw();
        if (button.disabled) (buttons.find(item => !item.disabled) || byId("reset-bag")).focus();
    };
    byId("bag-case").onchange = reset;
    byId("reset-bag").onclick = reset;
    byId("ball-answer").onsubmit = event => {
        event.preventDefault();
        const guesses = [Number(byId("last-even").value), Number(byId("last-odd").value)];
        if (guesses.every((value, index) => value === DATA.lastBall[index])) win("Both predictions are correct.");
        else message("Try both starting bags and compare the white counts.", "bad");
    };
    draw();
}

function missingNumber() {
    let round = 0;
    game.innerHTML = '<div class="controls"><button id="new-list">New list</button></div><div class="numbers" id="numbers" tabindex="0" role="region" aria-label="Shuffled numbers"></div>';
    const form = numberForm(["Missing number"], ([answer]) => {
        if (answer === DATA.missingAnswers[round]) win(`Correct. The missing number is ${answer}.`);
        else message("That number is in the list. Try the running-sum method.", "bad");
    });
    form.querySelector("input").min = 1;
    form.querySelector("input").max = 100;
    function draw() {
        byId("numbers").innerHTML = DATA.missingLists[round].map(n => `<span>${n}</span>`).join("");
        byId("numbers").scrollTop = 0;
        form.reset();
    }
    byId("new-list").onclick = () => {
        round = (round + 1) % DATA.missingLists.length;
        draw();
        message("A fresh list is ready.");
    };
    draw();
}

function countingTriangles() {
    let target = 4;
    game.innerHTML = `<div class="controls"><label>Predict round <select id="triangle-round">${[3, 4, 5, 6, 7].map(n => `<option${n === target ? " selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <canvas class="triangle-picture" id="triangle-picture" width="680" height="360" role="img" aria-label="Triangle cluster"></canvas><p class="caption" id="triangle-label"></p>`;
    const form = numberForm(["Small triangles in the next round"], ([answer]) => {
        if (answer === DATA.triangles[target]) {
            drawTriangles(target);
            win(`Correct. Round ${target} contains ${answer} small triangles.`);
        } else message("Count how many tiles each round added, then extend that pattern.", "bad");
    });
    byId("triangle-round").onchange = event => {
        target = Number(event.target.value);
        form.reset();
        drawTriangles(target - 1);
        message("Predict the total after one more round.");
    };
    drawTriangles(target - 1);
}

function drawTriangles(rounds) {
    const canvas = byId("triangle-picture");
    const context = canvas.getContext("2d");
    const tiles = new Map();
    const key = tile => tile.slice(0, 3).join(",");
    let edge = [[0, 0, 0, 1]];
    tiles.set(key(edge[0]), edge[0]);

    // Triangular grid par har tile ki teen neighbors hoti hain.
    for (let round = 2; round <= rounds; round++) {
        const next = [];
        for (const [x, y, down] of edge) {
            const step = down ? 1 : -1;
            for (const tile of [[x, y, 1 - down, round], [x + step, y, 1 - down, round], [x, y + step, 1 - down, round]]) {
                if (tiles.has(key(tile))) continue;
                tiles.set(key(tile), tile);
                next.push(tile);
            }
        }
        edge = next;
    }
    const points = [...tiles.values()].map(([x, y, down, round]) => {
        const corners = down ? [[x + 1, y], [x, y + 1], [x + 1, y + 1]] : [[x, y], [x + 1, y], [x, y + 1]];
        return { round, corners: corners.map(([i, j]) => [i + j / 2, j * Math.sqrt(3) / 2]) };
    });
    const all = points.flatMap(tile => tile.corners);
    const xs = all.map(point => point[0]);
    const ys = all.map(point => point[1]);
    const centerX = (Math.max(...xs) + Math.min(...xs)) / 2;
    const centerY = (Math.max(...ys) + Math.min(...ys)) / 2;
    const scale = Math.min(72, 310 / (Math.max(...ys) - Math.min(...ys)));
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const tile of points) {
        context.beginPath();
        for (const [x, y] of tile.corners) context.lineTo(340 + (x - centerX) * scale, 180 + (y - centerY) * scale);
        context.closePath();
        context.fillStyle = tile.round === rounds ? "#ecc667" : "#b8cfaf";
        context.strokeStyle = "#203d32";
        context.lineWidth = 2;
        context.fill();
        context.stroke();
    }
    const caption = `Round ${rounds} · ${tiles.size} small triangles. Gold shows the latest layer.`;
    canvas.setAttribute("aria-label", caption);
    byId("triangle-label").textContent = caption;
}

function springScale() {
    game.innerHTML = `<div class="tokens" id="coin-tokens"></div>
        <div class="controls"><button id="weigh" class="primary">Weigh selected coins</button><button id="scale-reset">New fake coin</button></div>
        <ol id="readings" aria-label="Scale readings"></ol>
        <form class="answer" id="coin-guess"><label>Your suspect
            <select required id="coin-number"><option value="">Choose a coin</option>${Array.from({ length: DATA.coinCount }, (_, i) => `<option>${i + 1}</option>`).join("")}</select>
        </label><button>Check suspect</button></form>`;
    const coins = Array.from({ length: DATA.coinCount }, (_, i) => i + 1);
    const tokens = byId("coin-tokens");
    tokens.innerHTML = coins.map(n => `<button aria-pressed="false" data-coin="${n}">Coin ${n}</button>`).join("");
    const readings = byId("readings");
    const weigh = byId("weigh");
    const picks = new Set();
    let fake, offset, suspects, count;
    function reset() {
        fake = coins[Math.floor(Math.random() * coins.length)];
        offset = Math.random() < 0.5 ? -2 : 2;
        suspects = [...coins];
        count = 0;
        readings.replaceChildren();
        byId("coin-guess").reset();
        clearPicks();
        message(`You have ${DATA.weighings} weighings.`);
    }
    function clearPicks() {
        picks.clear();
        for (const button of tokens.children) button.setAttribute("aria-pressed", "false");
        weigh.disabled = count >= DATA.weighings;
    }
    tokens.onclick = event => {
        const button = event.target.closest("button");
        if (!button) return;
        const coin = Number(button.dataset.coin);
        if (picks.has(coin)) picks.delete(coin);
        else picks.add(coin);
        button.setAttribute("aria-pressed", String(picks.has(coin)));
    };
    weigh.onclick = () => {
        if (!picks.size || count >= DATA.weighings) return message("Select coins before weighing.", "bad");
        const expected = 10 * picks.size;
        const weight = expected + (picks.has(fake) ? offset : 0);
        // Normal weight ka matlab fake group ke bahar hai.
        suspects = suspects.filter(coin => picks.has(coin) === (weight !== expected));
        count++;
        const reading = document.createElement("li");
        reading.textContent = `Coins ${[...picks].sort((a, b) => a - b).join(", ")}: ${weight} g (genuine total: ${expected} g)`;
        readings.append(reading);
        clearPicks();
        if (weigh.disabled) byId("coin-number").focus();
        message(`${suspects.length} possible ${suspects.length === 1 ? "suspect" : "suspects"} remain. ${DATA.weighings - count} weighings left.`);
    };
    byId("scale-reset").onclick = reset;
    byId("coin-guess").onsubmit = event => {
        event.preventDefault();
        if (suspects.length !== 1) return message("Your readings must rule out every other coin. Start a new round if you ran out of weighings.", "bad");
        if (Number(byId("coin-number").value) === fake) win(`Correct. Coin ${fake} is the fake. You used ${count} weighings.`);
        else message("That coin was ruled out. Review the scale readings.", "bad");
    };
    reset();
}

function cuttingBoard() {
    game.innerHTML = `<p id="cut-status"></p><div class="piece-list" id="pieces"></div>
        <div class="controls"><label>Cut placement <select id="cut-style"><option value="half">Near the middle</option><option value="edge">One unit from the edge</option></select></label>
        <button id="vertical-cut">Vertical cut</button><button id="horizontal-cut">Horizontal cut</button><button id="board-reset">Reset board</button></div>`;
    let pieces, cuts;
    function draw() {
        byId("cut-status").textContent = `${cuts} cut rounds · ${pieces.length} pieces`;
        const groups = new Map();
        for (const piece of pieces) {
            const label = piece.join(" × ");
            groups.set(label, (groups.get(label) || 0) + 1);
        }
        byId("pieces").innerHTML = [...groups].map(([size, count]) => `<span>${count} of ${size}</span>`).join("");
        byId("vertical-cut").disabled = pieces.every(piece => piece[1] === 1);
        byId("horizontal-cut").disabled = pieces.every(piece => piece[0] === 1);
    }
    function cut(axis) {
        // Pieces ko stack mein align karke aik pass mein selected dimension split kartay hain.
        const half = byId("cut-style").value === "half";
        pieces = pieces.flatMap(piece => {
            if (piece[axis] === 1) return [piece];
            const first = [...piece];
            const second = [...piece];
            first[axis] = half ? Math.floor(piece[axis] / 2) : 1;
            second[axis] -= first[axis];
            return [first, second];
        });
        cuts++;
        const focused = document.activeElement;
        draw();
        if (focused.disabled) game.querySelector(".controls button:not(:disabled)").focus();
        if (!pieces.every(([height, width]) => height === 1 && width === 1)) return;
        if (cuts === DATA.cuts) win(`You made 35 unit squares in the minimum ${cuts} rounds.`);
        else message(`All 35 pieces are unit squares. Try again using fewer than ${cuts} rounds.`, "bad");
    }
    function reset() {
        pieces = [DATA.boardSize];
        cuts = 0;
        draw();
        message("Choose a direction to cut the stack.");
    }
    byId("vertical-cut").onclick = () => cut(1);
    byId("horizontal-cut").onclick = () => cut(0);
    byId("board-reset").onclick = reset;
    reset();
}

function odometer() {
    const digits = [1, 0, 1, 1, 1, 1];
    game.innerHTML = '<p class="caption">Try an example reading. Click a digit to turn it.</p><div class="digits" id="digits"></div><p id="ones-here"></p>';
    const wheels = byId("digits");
    wheels.innerHTML = digits.map(() => '<button></button>').join("");
    function draw() {
        [...wheels.children].forEach((button, i) => {
            button.textContent = digits[i];
            button.dataset.one = String(digits[i] === 1);
            button.setAttribute("aria-label", `Digit ${i + 1}: ${digits[i]}. Increase digit`);
        });
        const count = digits.filter(digit => digit === 1).length;
        byId("ones-here").textContent = `This reading contributes ${count} to the total number of 1s.`;
    }
    [...wheels.children].forEach((button, i) => button.onclick = () => {
        digits[i] = (digits[i] + 1) % 10;
        draw();
    });
    numberForm(["Readings with at least one 1", "Total appearances of the digit 1"], answers => {
        if (answers.every((answer, i) => answer === DATA.odometer[i])) win("Correct. A reading can contribute several 1s to the second count.");
        else message("Count readings for the first field and digit occurrences for the second.", "bad");
    });
    draw();
}

function recruits() {
    game.innerHTML = `<p class="caption">Select two heights to swap them. Heights are in centimeters.</p><div class="tokens" id="lineup"></div><p id="line-gap"></p>
        <form class="answer" id="check-line"><label>Does tallest first, shortest last minimize the signed sum?
        <select required id="signed"><option value="">Choose yes or no</option><option>Yes</option><option>No</option></select></label><button class="primary">Check lineup</button></form>`;
    const line = [...DATA.recruits];
    const lineup = byId("lineup");
    let first = null;
    lineup.innerHTML = line.map((_, i) => `<button data-place="${i}"></button>`).join("");
    function draw() {
        [...lineup.children].forEach((button, i) => {
            button.textContent = line[i];
            button.setAttribute("aria-label", `Position ${i + 1}, ${line[i]} centimeters`);
            button.setAttribute("aria-pressed", String(first === i));
        });
        byId("line-gap").textContent = `Total absolute gap: ${gap()} cm`;
    }
    function gap() {
        return line.slice(1).reduce((sum, height, i) => sum + Math.abs(height - line[i]), 0);
    }
    lineup.onclick = event => {
        const button = event.target.closest("button");
        if (!button) return;
        const position = Number(button.dataset.place);
        if (first === null) first = position;
        else {
            [line[first], line[position]] = [line[position], line[first]];
            first = null;
        }
        draw();
    };
    byId("check-line").onsubmit = event => {
        event.preventDefault();
        if (gap() !== DATA.recruitGap) return message("You can lower the total absolute gap. Look for a shorter path through the heights.", "bad");
        if (byId("signed").value !== "Yes") return message("The lineup is optimal. For the signed question, cancel the interior terms.", "bad");
        win("Correct. Your lineup has the minimum absolute gap, and the signed answer is yes.");
    };
    draw();
}

function rabbits() {
    let month = 0;
    game.innerHTML = '<div class="tiles" id="rabbit-totals"></div><div class="controls"><button id="advance-month">Advance one month</button></div>';
    const form = numberForm(["Rabbit pairs in month 12"], ([answer]) => {
        if (answer !== DATA.rabbits[12]) return message("Add the previous two monthly totals.", "bad");
        month = 12;
        draw();
        win("Correct. There are 233 pairs at the end of month 12.");
    });
    function draw() {
        byId("rabbit-totals").innerHTML = DATA.rabbits.slice(0, month + 1).map((count, i) => `<span>M${i}: ${count}</span>`).join("");
        byId("advance-month").disabled = month >= 11;
    }
    byId("advance-month").onclick = () => {
        if (month >= 11) return;
        month++;
        draw();
        if (month === 11) form.querySelector("input").focus();
    };
    draw();
}

function sorting() {
    let stage = 0;
    game.innerHTML = '<p id="deck-stage"></p><div class="card-scroll" tabindex="0" role="region" aria-label="Four rows of cards"><div class="deck" id="deck"></div></div><div class="controls"><button id="row-sort">Sort rows</button><button id="column-sort" disabled>Sort columns</button><button id="deck-reset">Reset deck</button></div>';
    const form = numberForm(["Worst-case swaps to sort rows again"], ([answer]) => {
        if (stage < 2) return message("Run both sorting passes to see what changes.", "bad");
        if (answer === DATA.rowSwaps) win("Correct. Even after column sorting, each row stays in order.");
        else message("Read each row left to right. Check rank first, then suit.", "bad");
    });
    const rank = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    const suit = ["♣", "♦", "♥", "♠"];
    function draw() {
        byId("deck-stage").textContent = ["Shuffled deck", "Rows sorted", "Rows sorted, then columns sorted"][stage];
        byId("deck").innerHTML = DATA.decks[stage].map(card => {
            const kind = card % 4;
            return `<span class="playing-card ${kind === 1 || kind === 2 ? "red" : ""}">${rank[Math.floor(card / 4)]}${suit[kind]}</span>`;
        }).join("");
        byId("row-sort").disabled = stage !== 0;
        byId("column-sort").disabled = stage !== 1;
    }
    byId("row-sort").onclick = () => { stage = 1; draw(); byId("column-sort").focus(); };
    byId("column-sort").onclick = () => { stage = 2; draw(); form.querySelector("input").focus(); };
    byId("deck-reset").onclick = () => { stage = 0; form.reset(); draw(); };
    draw();
}

function hats() {
    game.innerHTML = `<p class="caption">Test your rule with different numbers of black hats. Every earlier lineup is assumed empty.</p>
        <div class="controls"><label>Black hats in the group <select id="black-hats">${Array.from({ length: 11 }, (_, i) => `<option${i === 3 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></label></div>
        <p id="hat-views"></p><form class="answer" id="hat-rule"><label>If I see b black hats, I step forward in
            <select required id="hat-choice"><option value="">Choose a rule</option><option value="0">Round b</option><option value="1">Round b + 1</option><option value="2">Round b + 2</option></select>
        </label><button class="primary">Test all lineups</button></form>`;
    function draw() {
        const black = Number(byId("black-hats").value);
        byId("hat-views").textContent = `A player in a black hat sees ${black - 1} black hats. A player in a white hat sees ${black}.`;
    }
    byId("black-hats").onchange = draw;
    byId("hat-rule").onsubmit = event => {
        event.preventDefault();
        const offset = Number(byId("hat-choice").value);
        const black = Number(byId("black-hats").value);
        const valid = DATA.hatRounds.slice(1).every((round, i) => i + offset === round);
        if (valid) win(`Correct for all 11 hat splits. In this example the black hats step forward in round ${DATA.hatRounds[black]}.`);
        else message("Try the case with one black hat. The first lineup is round 1.", "bad");
    };
    draw();
}

function coinTriangle() {
    const initial = [2, 6, 7, 8, 10, 11, 12, 13, 14];
    const occupied = new Set(initial);
    let selected = null;
    let moves = 0;
    game.innerHTML = '<p class="caption">Select a coin, then select an empty cell.</p><div class="coin-grid" id="coin-grid"></div><div class="controls"><button id="coin-reset">Reset triangle</button></div><p id="move-count">0 moves</p>';
    const board = byId("coin-grid");
    board.innerHTML = Array.from({ length: 15 }, (_, i) => `<button class="coin-cell" data-cell="${i}"></button>`).join("");
    function draw() {
        [...board.children].forEach((cell, i) => {
            const hasCoin = occupied.has(i);
            cell.textContent = hasCoin ? "●" : "·";
            cell.dataset.coin = String(hasCoin);
            cell.setAttribute("aria-pressed", String(selected === i));
            cell.setAttribute("aria-label", `Row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}: ${hasCoin ? "coin" : "empty"}`);
        });
        byId("move-count").textContent = `${moves} ${moves === 1 ? "move" : "moves"}`;
    }
    board.onclick = event => {
        const cell = event.target.closest("button");
        if (!cell) return;
        const index = Number(cell.dataset.cell);
        if (occupied.has(index)) selected = selected === index ? null : index;
        else if (selected !== null) {
            occupied.delete(selected);
            occupied.add(index);
            selected = null;
            moves++;
            // Check karo teenon rows mein wohi teen saath wali columns filled hain.
            const square = [0, 1, 2].some(left =>
                [0, 5, 10].every(row => [0, 1, 2].every(offset => occupied.has(row + left + offset))));
            if (square && moves === DATA.coinMoves) win(`Square complete in the minimum ${moves} moves.`);
            else if (square) message("That is a square. Reset and try to keep more coins in their original positions.", "bad");
            else message("Keep going until all nine coins form a square.");
        }
        draw();
    };
    byId("coin-reset").onclick = () => {
        occupied.clear();
        initial.forEach(cell => occupied.add(cell));
        selected = null;
        moves = 0;
        draw();
        message("The original triangle is back.");
    };
    draw();
}

openPuzzle();
