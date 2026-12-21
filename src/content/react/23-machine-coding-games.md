## Machine Coding: Games & Logic
Small games are popular because they need a clear state model and correct update logic in a short time. Tic-tac-toe, traffic light and grid lights are asked a lot at product companies. Focus on the rules first, then the UI.
---
### ❓ 1. Tic-Tac-Toe ⭐
```jsx
// Build tic-tac-toe for two players:
// - 3×3 board, X goes first, players alternate
// - show the winner, or "Draw" when the board is full
// - ignore clicks on filled cells or after the game ends
// - "Restart" button; bonus: undo the last move
```
```jsx
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

function getWinner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return { player: board[a], line: [a, b, c] };
  }
  return null;
}

export default function TicTacToe() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const board = history[history.length - 1];
  const xIsNext = history.length % 2 === 1; // derived: no separate turn state
  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const play = (i) => {
    if (board[i] || winner) return;
    const next = [...board];
    next[i] = xIsNext ? "X" : "O";
    setHistory([...history, next]);
  };

  const status = winner ? `Winner: ${winner.player}` : isDraw ? "Draw!" : `Next player: ${xIsNext ? "X" : "O"}`;

  return (
    <div>
      <p aria-live="polite"><strong>{status}</strong></p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 64px)", gap: 4 }}>
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => play(i)}
            aria-label={`Cell ${i + 1}${cell ? `, ${cell}` : ""}`}
            style={{ height: 64, fontSize: 28, fontWeight: 700, background: winner?.line.includes(i) ? "#c8e6c9" : "#fff" }}
          >
            {cell}
          </button>
        ))}
      </div>
      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <button onClick={() => setHistory([Array(9).fill(null)])}>Restart</button>
        <button onClick={() => setHistory((h) => h.slice(0, -1))} disabled={history.length === 1}>Undo</button>
      </div>
    </div>
  );
}
```
> Keeping a history of boards makes Undo a one-liner, and whose turn it is comes from the history length, so it can't get out of sync. A follow-up is an N×N board: generate the winning lines from the size instead of hard-coding them.
---
### ❓ 2. Traffic Light ⭐
```jsx
// Build a traffic light:
// - red for 4 s, then green for 3 s, then yellow for 1 s, then back to red
// - only the current light is bright
// - the durations should be easy to change (config, not if/else)
```
```jsx
const CONFIG = {
  red: { duration: 4000, next: "green" },
  green: { duration: 3000, next: "yellow" },
  yellow: { duration: 1000, next: "red" },
};
const ORDER = ["red", "yellow", "green"];

export default function TrafficLight() {
  const [light, setLight] = useState("red");

  useEffect(() => {
    const id = setTimeout(() => setLight(CONFIG[light].next), CONFIG[light].duration);
    return () => clearTimeout(id);
  }, [light]);

  return (
    <div
      aria-label={`Traffic light is ${light}`}
      style={{ display: "inline-flex", flexDirection: "column", gap: 10, padding: 14, background: "#222", borderRadius: 16 }}
    >
      {ORDER.map((color) => (
        <div
          key={color}
          style={{ width: 56, height: 56, borderRadius: "50%", background: color, opacity: light === color ? 1 : 0.2, transition: "opacity 0.2s" }}
        />
      ))}
    </div>
  );
}
```
> The light is a tiny state machine: each state knows its duration and the next state, so adding a "flashing" mode or changing timings is a config change. One setTimeout per state (cleared in cleanup) is simpler and more accurate than a shared setInterval.
---
### ❓ 3. Grid Lights ⭐
```jsx
// Build a 3×3 grid of cells (the middle one is hidden):
// - clicking a cell turns it green
// - when all 8 cells are green, they turn off one by one
//   in the REVERSE order they were clicked, every 300 ms
// - no clicks allowed while they are turning off
```
```jsx
const CELLS = [1, 1, 1, 1, 0, 1, 1, 1, 1]; // 0 = hidden middle cell
const TOTAL = CELLS.filter(Boolean).length;

export default function GridLights() {
  const [order, setOrder] = useState([]); // indexes in the order they were clicked
  const [deactivating, setDeactivating] = useState(false);

  // turn off the most recent cell every 300 ms until none are left
  useEffect(() => {
    if (!deactivating) return;
    if (order.length === 0) {
      setDeactivating(false);
      return;
    }
    const id = setTimeout(() => setOrder((o) => o.slice(0, -1)), 300);
    return () => clearTimeout(id);
  }, [deactivating, order]);

  const activate = (i) => {
    if (deactivating || order.includes(i)) return;
    const next = [...order, i];
    setOrder(next);
    if (next.length === TOTAL) setDeactivating(true);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 70px)", gap: 8 }}>
      {CELLS.map((visible, i) =>
        visible ? (
          <button
            key={i}
            onClick={() => activate(i)}
            disabled={deactivating}
            aria-label={`Cell ${i + 1}${order.includes(i) ? ", on" : ""}`}
            style={{ height: 70, border: "2px solid #333", background: order.includes(i) ? "#2e7d32" : "#fff" }}
          />
        ) : (
          <span key={i} />
        )
      )}
    </div>
  );
}
```
> Storing the click order as an array answers both questions at once: which cells are on (includes) and which one turns off next (the last item). Each timeout removes one cell and the effect runs again for the next, stopping when the array is empty; the cleanup clears it on unmount.
---
### ❓ 4. Memory Card Game
```jsx
// Build a memory game:
// - 8 cards (4 pairs) shuffled face down
// - click two cards to flip them; if they match they stay open,
//   otherwise they flip back after 800 ms
// - can't click while two unmatched cards are showing
// - show the number of moves and "You won!" at the end
```
```jsx
const EMOJIS = ["🍎", "🍌", "🍇", "🥭"];

function newDeck() {
  return [...EMOJIS, ...EMOJIS]
    .map((emoji, i) => ({ id: i, emoji, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort);
}

export default function MemoryGame() {
  const [cards, setCards] = useState(newDeck);
  const [flipped, setFlipped] = useState([]); // up to 2 card ids
  const [matched, setMatched] = useState([]); // emojis already matched
  const [moves, setMoves] = useState(0);

  // two cards open that don't match: flip them back after 800 ms
  useEffect(() => {
    if (flipped.length !== 2) return;
    const id = setTimeout(() => setFlipped([]), 800);
    return () => clearTimeout(id);
  }, [flipped]);

  const flip = (card) => {
    if (flipped.length === 2 || flipped.includes(card.id) || matched.includes(card.emoji)) return;
    const next = [...flipped, card.id];
    if (next.length < 2) return setFlipped(next);
    setMoves((m) => m + 1);
    const first = cards.find((c) => c.id === next[0]);
    if (first.emoji === card.emoji) {
      setMatched((m) => [...m, card.emoji]);
      setFlipped([]);
    } else {
      setFlipped(next);
    }
  };

  const restart = () => {
    setCards(newDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const won = matched.length === EMOJIS.length;

  return (
    <div>
      <p>Moves: {moves} {won && <strong>🎉 You won!</strong>}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 64px)", gap: 8 }}>
        {cards.map((card) => {
          const open = flipped.includes(card.id) || matched.includes(card.emoji);
          return (
            <button key={card.id} onClick={() => flip(card)} aria-label={open ? card.emoji : "Hidden card"} style={{ height: 64, fontSize: 28, background: open ? "#fff" : "#5c6bc0" }}>
              {open ? card.emoji : ""}
            </button>
          );
        })}
      </div>
      <button onClick={restart} style={{ marginTop: 10 }}>Restart</button>
    </div>
  );
}
```
> The match check happens in the click handler, where the user action is. The effect only handles the timer: two unmatched cards flip back after 800 ms, and the timeout is cleared if the game restarts. Passing newDeck (not newDeck()) to useState shuffles only once, on the first render.
---
### ❓ 5. Countdown Timer
```jsx
// Build a countdown timer:
// - inputs for minutes and seconds, Start / Pause / Reset
// - show MM:SS and count down every second
// - at 00:00 show "Time's up!" and stop
// - must stay accurate even if the tab is in the background
```
```jsx
const pad = (n) => String(n).padStart(2, "0");

export default function Countdown() {
  const [minutes, setMinutes] = useState(1);
  const [seconds, setSeconds] = useState(0);
  const [left, setLeft] = useState(null); // ms left, null = not started
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const end = Date.now() + left; // compare with the clock, not a counter
    const id = setInterval(() => {
      const remaining = Math.max(0, end - Date.now());
      setLeft(remaining);
      if (remaining === 0) setRunning(false);
    }, 250);
    return () => clearInterval(id);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    if (left === null || left === 0) setLeft((minutes * 60 + seconds) * 1000);
    setRunning(true);
  };

  const total = Math.ceil((left ?? (minutes * 60 + seconds) * 1000) / 1000);

  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <label>Min <input type="number" min="0" value={minutes} onChange={(e) => setMinutes(Math.max(0, +e.target.value))} disabled={running} style={{ width: 60 }} /></label>
        <label>Sec <input type="number" min="0" max="59" value={seconds} onChange={(e) => setSeconds(Math.min(59, Math.max(0, +e.target.value)))} disabled={running} style={{ width: 60 }} /></label>
      </div>
      <p style={{ fontSize: 40, fontFamily: "monospace", margin: "12px 0" }}>{pad(Math.floor(total / 60))}:{pad(total % 60)}</p>
      {left === 0 && <p role="alert">⏰ Time's up!</p>}
      <div style={{ display: "flex", gap: 8 }}>
        {running ? <button onClick={() => setRunning(false)}>Pause</button> : <button onClick={start} disabled={minutes * 60 + seconds === 0}>Start</button>}
        <button onClick={() => { setRunning(false); setLeft(null); }}>Reset</button>
      </div>
    </div>
  );
}
```
> Browsers slow down intervals in background tabs, so counting ticks drifts. Saving the end time and calculating the remaining time from Date.now() keeps it accurate. Pause just stops the interval; the remaining time is already in state.
---
### 🎯 Interview Questions
- How do you check a tic-tac-toe winner for any board size? → Generate all rows, columns and the two diagonals for N, then check if every cell in a line has the same non-empty value. Checking only the lines through the last move makes it O(N).
- Why use setTimeout per state in the traffic light instead of one setInterval? → Each light has a different duration. A timeout started when the state changes always uses the right duration and is cleared automatically when the state changes again.
- Why is a countdown based on Date.now() more accurate than decrementing every second? → setInterval is not exact and is throttled in background tabs, so counters drift. Comparing with the real clock always gives the true remaining time.
- How do you stop a timer when the component unmounts? → Start it inside useEffect and return a cleanup that calls clearInterval or clearTimeout.
- What's the bug if you write useState(newDeck()) instead of useState(newDeck)? → newDeck() runs on every render (the result is ignored after the first), wasting work. Passing the function makes it a lazy initializer that runs once.
---
### ✍️ Practice Task
- Add a score board to tic-tac-toe and let players choose X or O.
- Make grid lights work for any N×N grid.
- Add a pedestrian button to the traffic light that switches it to red sooner.
- Show a "best moves" record for the memory game saved in localStorage.
