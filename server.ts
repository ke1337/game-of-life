import { GameOfLife, DEAD, RED, GREEN } from "./game-of-life";

const game = new GameOfLife(80, 60);
game.randomize();

Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return new Response(getHTML(), {
        headers: { "Content-Type": "text/html" },
      });
    }

    if (url.pathname === "/api/state") {
      return Response.json({
        grid: Array.from(game.current),
        generation: 0,
        population: game.current.reduce(
          (sum, cell) => sum + (cell !== DEAD ? 1 : 0),
          0,
        ),
      });
    }

    if (url.pathname === "/api/step" && req.method === "POST") {
      game.step();
      return Response.json({
        grid: Array.from(game.current),
        generation: 0,
        population: game.current.reduce(
          (sum, cell) => sum + (cell !== DEAD ? 1 : 0),
          0,
        ),
      });
    }

    if (url.pathname === "/api/randomize" && req.method === "POST") {
      game.randomize();
      return Response.json({
        grid: Array.from(game.current),
        generation: 0,
        population: game.current.reduce(
          (sum, cell) => sum + (cell !== DEAD ? 1 : 0),
          0,
        ),
      });
    }

    if (url.pathname === "/api/clear" && req.method === "POST") {
      game.clear();
      return Response.json({
        grid: Array.from(game.current),
        generation: 0,
        population: 0,
      });
    }

    if (url.pathname === "/api/pattern" && req.method === "POST") {
      const body = await req.json();
      const { pattern } = body;
      game.clear();

      const centerX = Math.floor(game.width / 2);
      const centerY = Math.floor(game.height / 2);

      const patterns: Record<string, number[][]> = {
        glider: [
          [0, -1],
          [1, 0],
          [-1, 1],
          [0, 1],
          [1, 1],
        ],
        blinker: [
          [0, -1],
          [0, 0],
          [0, 1],
        ],
        pulsar: [
          [-6, -4],
          [-6, -3],
          [-6, -2],
          [-6, 2],
          [-6, 3],
          [-6, 4],
          [-4, -6],
          [-3, -6],
          [-2, -6],
          [-4, -1],
          [-3, -1],
          [-2, -1],
          [-4, 1],
          [-3, 1],
          [-2, 1],
          [-4, 6],
          [-3, 6],
          [-2, 6],
          [-1, -4],
          [-1, -3],
          [-1, -2],
          [-1, 2],
          [-1, 3],
          [-1, 4],
          [1, -4],
          [1, -3],
          [1, -2],
          [1, 2],
          [1, 3],
          [1, 4],
          [2, -6],
          [3, -6],
          [4, -6],
          [2, -1],
          [3, -1],
          [4, -1],
          [2, 1],
          [3, 1],
          [4, 1],
          [2, 6],
          [3, 6],
          [4, 6],
          [6, -4],
          [6, -3],
          [6, -2],
          [6, 2],
          [6, 3],
          [6, 4],
        ],
        gosper: [
          [0, 4],
          [0, 5],
          [1, 4],
          [1, 5],
          [10, 4],
          [10, 5],
          [10, 6],
          [11, 3],
          [11, 7],
          [12, 2],
          [12, 8],
          [13, 2],
          [13, 8],
          [14, 5],
          [15, 3],
          [15, 7],
          [16, 4],
          [16, 5],
          [16, 6],
          [17, 5],
          [20, 2],
          [20, 3],
          [20, 4],
          [21, 2],
          [21, 3],
          [21, 4],
          [22, 1],
          [22, 5],
          [24, 0],
          [24, 1],
          [24, 5],
          [24, 6],
          [34, 2],
          [34, 3],
          [35, 2],
          [35, 3],
        ],
      };

      const coords = patterns[pattern];
      if (coords) {
        coords.forEach(([dx, dy]: number[]) => {
          game.setCell(
            centerX + dx,
            centerY + dy,
            Math.random() < 0.5 ? RED : GREEN,
          );
        });
      }

      return Response.json({
        grid: Array.from(game.current),
        generation: 0,
        population: game.current.reduce(
          (sum, cell) => sum + (cell !== DEAD ? 1 : 0),
          0,
        ),
      });
    }

    return new Response("Not Found", { status: 404 });
  },
});

console.log("Game of Life server running on http://localhost:3000");

function getHTML(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Game of Life</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #1a1a2e;
      color: #eee;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }

    h1 {
      margin-bottom: 20px;
      font-size: 2rem;
      color: #4ecca3;
    }

    .controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
      justify-content: center;
    }

    button {
      padding: 10px 20px;
      font-size: 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      background: #4ecca3;
      color: #1a1a2e;
      font-weight: bold;
      transition: all 0.2s;
    }

    button:hover {
      background: #45b892;
      transform: translateY(-2px);
    }

    button:active {
      transform: translateY(0);
    }

    button.secondary {
      background: #16213e;
      color: #eee;
      border: 2px solid #4ecca3;
    }

    button.secondary:hover {
      background: #1a1a2e;
    }

    .speed-control {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #16213e;
      padding: 10px 20px;
      border-radius: 5px;
    }

    .speed-control label {
      font-size: 0.9rem;
    }

    .speed-control input {
      width: 150px;
    }

    .stats {
      margin-bottom: 15px;
      font-size: 1.1rem;
      color: #4ecca3;
    }

    .canvas-container {
      border: 3px solid #4ecca3;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(78, 204, 163, 0.2);
    }

    canvas {
      display: block;
      cursor: crosshair;
    }

    .instructions {
      margin-top: 20px;
      text-align: center;
      color: #888;
      font-size: 0.9rem;
    }

    .patterns {
      margin-top: 15px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .patterns button {
      padding: 8px 15px;
      font-size: 0.9rem;
    }

    .color-selector {
      display: flex;
      gap: 5px;
      align-items: center;
    }

    .color-btn {
      padding: 8px 15px;
      font-size: 0.9rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.2s;
    }

    .color-btn:hover {
      transform: translateY(-2px);
    }

    .color-btn.active {
      box-shadow: 0 0 0 3px rgba(78, 204, 163, 0.5);
    }

    .rules {
      margin-top: 30px;
      background: #16213e;
      padding: 20px;
      border-radius: 10px;
      max-width: 600px;
    }

    .rules h3 {
      color: #4ecca3;
      margin-bottom: 15px;
      font-size: 1.2rem;
    }

    .rule-section {
      margin-bottom: 15px;
    }

    .rule-section h4 {
      color: #eee;
      margin-bottom: 8px;
      font-size: 1rem;
    }

    .rules ul {
      list-style: none;
      padding: 0;
    }

    .rules li {
      color: #aaa;
      margin-bottom: 5px;
      padding-left: 15px;
      position: relative;
    }

    .rules li:before {
      content: "•";
      position: absolute;
      left: 0;
      color: #4ecca3;
    }
  </style>
</head>
<body>
  <h1>Game of Life</h1>
  
  <div class="controls">
    <button id="startBtn">Start</button>
    <button id="stopBtn" class="secondary">Stop</button>
    <button id="stepBtn" class="secondary">Step</button>
    <button id="clearBtn" class="secondary">Clear</button>
    <button id="randomBtn" class="secondary">Randomize</button>
    <div class="color-selector">
      <button class="color-btn" data-color="green" style="background: #4ecca3; color: #1a1a2e">Green</button>
      <button class="color-btn secondary" data-color="red" style="background: #e74c3c; color: #1a1a2e">Red</button>
      <button class="color-btn secondary" data-color="dead" style="background: #1a1a2e; color: #eee; border: 2px solid #4ecca3">Eraser</button>
    </div>
  </div>

  <div class="speed-control">
    <label for="speedSlider">Speed:</label>
    <input type="range" id="speedSlider" min="1" max="60" value="10">
    <span id="speedValue">10 fps</span>
  </div>

  <div class="stats">
    Generation: <span id="generation">0</span> | 
    Population: <span id="population">0</span> |
    <span style="color: #e74c3c">Red: <span id="redCount">0</span></span> |
    <span style="color: #4ecca3">Green: <span id="greenCount">0</span></span>
  </div>

  <div class="canvas-container">
    <canvas id="canvas"></canvas>
  </div>

  <div class="patterns">
    <button class="secondary" onclick="loadPattern('glider')">Glider</button>
    <button class="secondary" onclick="loadPattern('blinker')">Blinker</button>
    <button class="secondary" onclick="loadPattern('pulsar')">Pulsar</button>
    <button class="secondary" onclick="loadPattern('gosper')">Gosper Gun</button>
  </div>

  <div class="instructions">
    Click or drag on the grid to toggle cells • Use controls to start/stop simulation
  </div>

  <div class="rules">
    <h3>Rules</h3>
    <div class="rule-section">
      <h4>Cell Survival & Death</h4>
      <ul>
        <li>Cell survives with 2 or 3 neighbors</li>
        <li>Cell dies with fewer than 2 or more than 3 neighbors</li>
        <li>New cell is born with exactly 3 neighbors</li>
      </ul>
    </div>
    <div class="rule-section">
      <h4>Gene Propagation</h4>
      <ul>
        <li>When a new cell is born, it inherits the dominant gene from its 3 neighbors</li>
        <li><span style="color: #4ecca3">Green (dominant)</span>: Wins if more green neighbors than red</li>
        <li><span style="color: #e74c3c">Red (recessive)</span>: Wins only if more red neighbors than green</li>
        <li>If equal, gene is chosen randomly (50/50)</li>
      </ul>
    </div>
  </div>

  <script>
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    const CELL_SIZE = 10;
    const GRID_WIDTH = 80;
    const GRID_HEIGHT = 60;
    const DEAD = 0;
    const RED = 1;
    const GREEN = 2;
    
    canvas.width = GRID_WIDTH * CELL_SIZE;
    canvas.height = GRID_HEIGHT * CELL_SIZE;
    
    let grid = new Uint8Array(GRID_WIDTH * GRID_HEIGHT);
    let running = false;
    let generation = 0;
    let animationId = null;
    let lastFrameTime = 0;
    let fps = 10;
    let isDrawing = false;
    let drawColor = GREEN;

    function getIndex(x, y) {
      return y * GRID_WIDTH + x;
    }

    function draw() {
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let y = 0; y < GRID_HEIGHT; y++) {
        for (let x = 0; x < GRID_WIDTH; x++) {
          const cell = grid[getIndex(x, y)];
          if (cell === RED) {
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
          } else if (cell === GREEN) {
            ctx.fillStyle = '#4ecca3';
            ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
          }
        }
      }
    }

    function updateStats() {
      document.getElementById('generation').textContent = generation;
      let redCount = 0;
      let greenCount = 0;
      for (let i = 0; i < grid.length; i++) {
        if (grid[i] === RED) redCount++;
        else if (grid[i] === GREEN) greenCount++;
      }
      document.getElementById('population').textContent = redCount + greenCount;
      document.getElementById('redCount').textContent = redCount;
      document.getElementById('greenCount').textContent = greenCount;
    }

    async function step() {
      const response = await fetch('/api/step', { method: 'POST' });
      const data = await response.json();
      grid = new Uint8Array(data.grid);
      generation++;
      updateStats();
    }

    async function gameLoop(timestamp) {
      if (!running) return;

      const frameInterval = 1000 / fps;
      const elapsed = timestamp - lastFrameTime;

      if (elapsed >= frameInterval) {
        await step();
        draw();
        lastFrameTime = timestamp - (elapsed % frameInterval);
      }

      animationId = requestAnimationFrame(gameLoop);
    }

    function start() {
      if (running) return;
      running = true;
      lastFrameTime = performance.now();
      animationId = requestAnimationFrame(gameLoop);
      document.getElementById('startBtn').classList.add('secondary');
      document.getElementById('stopBtn').classList.remove('secondary');
    }

    function stop() {
      running = false;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      document.getElementById('startBtn').classList.remove('secondary');
      document.getElementById('stopBtn').classList.add('secondary');
    }

    async function clear() {
      stop();
      const response = await fetch('/api/clear', { method: 'POST' });
      const data = await response.json();
      grid = new Uint8Array(data.grid);
      generation = 0;
      draw();
      updateStats();
    }

    async function randomize() {
      stop();
      const response = await fetch('/api/randomize', { method: 'POST' });
      const data = await response.json();
      grid = new Uint8Array(data.grid);
      generation = 0;
      draw();
      updateStats();
    }

    function toggleCell(x, y) {
      const gridX = Math.floor(x / CELL_SIZE);
      const gridY = Math.floor(y / CELL_SIZE);
      if (gridX >= 0 && gridX < GRID_WIDTH && gridY >= 0 && gridY < GRID_HEIGHT) {
        grid[getIndex(gridX, gridY)] = drawColor;
        draw();
        updateStats();
      }
    }

    async function loadPattern(pattern) {
      stop();
      const response = await fetch('/api/pattern', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pattern })
      });
      const data = await response.json();
      grid = new Uint8Array(data.grid);
      generation = 0;
      draw();
      updateStats();
    }

    canvas.addEventListener('mousedown', (e) => {
      isDrawing = true;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const gridX = Math.floor(x / CELL_SIZE);
      const gridY = Math.floor(y / CELL_SIZE);
      const currentCell = grid[getIndex(gridX, gridY)];
      if (currentCell === DEAD) {
        drawColor = GREEN;
      } else if (currentCell === GREEN) {
        drawColor = RED;
      } else {
        drawColor = DEAD;
      }
      toggleCell(x, y);
    });

    canvas.addEventListener('mousemove', (e) => {
      if (!isDrawing) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      toggleCell(x, y);
    });

    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mouseleave', () => isDrawing = false);

    document.getElementById('startBtn').addEventListener('click', start);
    document.getElementById('stopBtn').addEventListener('click', stop);
    document.getElementById('stepBtn').addEventListener('click', async () => {
      stop();
      await step();
      draw();
    });
    document.getElementById('clearBtn').addEventListener('click', clear);
    document.getElementById('randomBtn').addEventListener('click', randomize);

    document.getElementById('speedSlider').addEventListener('input', (e) => {
      fps = parseInt(e.target.value);
      document.getElementById('speedValue').textContent = fps + ' fps';
    });

    document.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.add('secondary'));
        btn.classList.remove('secondary');
        const color = btn.dataset.color;
        if (color === 'green') drawColor = GREEN;
        else if (color === 'red') drawColor = RED;
        else drawColor = DEAD;
      });
    });

    (async () => {
      const response = await fetch('/api/state');
      const data = await response.json();
      grid = new Uint8Array(data.grid);
      draw();
      updateStats();
    })();
  </script>
</body>
</html>`;
}
