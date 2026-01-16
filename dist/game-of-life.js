// game-of-life.ts
var DEAD = 0;
var RED = 1;
var GREEN = 2;

class GameOfLife {
  width;
  height;
  current;
  next;
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.current = new Uint8Array(width * height);
    this.next = new Uint8Array(width * height);
  }
  getIndex(x, y) {
    return y * this.width + x;
  }
  getCell(x, y) {
    const wrappedX = (x + this.width) % this.width;
    const wrappedY = (y + this.height) % this.height;
    return this.current[this.getIndex(wrappedX, wrappedY)];
  }
  setCell(x, y, value) {
    this.current[this.getIndex(x, y)] = value;
  }
  countNeighbors(x, y) {
    let count = 0;
    for (let dy = -1;dy <= 1; dy++) {
      for (let dx = -1;dx <= 1; dx++) {
        if (dx === 0 && dy === 0)
          continue;
        const cell = this.getCell(x + dx, y + dy);
        if (cell !== DEAD)
          count++;
      }
    }
    return count;
  }
  countNeighborGenes(x, y) {
    let red = 0;
    let green = 0;
    for (let dy = -1;dy <= 1; dy++) {
      for (let dx = -1;dx <= 1; dx++) {
        if (dx === 0 && dy === 0)
          continue;
        const cell = this.getCell(x + dx, y + dy);
        if (cell === RED)
          red++;
        else if (cell === GREEN)
          green++;
      }
    }
    return { red, green };
  }
  step() {
    this.next.fill(DEAD);
    for (let y = 0;y < this.height; y++) {
      for (let x = 0;x < this.width; x++) {
        const neighbors = this.countNeighbors(x, y);
        const idx = this.getIndex(x, y);
        const cell = this.current[idx];
        const alive = cell !== DEAD;
        const { red, green } = this.countNeighborGenes(x, y);
        if (alive) {
          if (neighbors === 2 || neighbors === 3) {
            this.next[idx] = cell;
          }
        } else {
          if (neighbors === 3) {
            if (green > red) {
              this.next[idx] = GREEN;
            } else if (red > green) {
              this.next[idx] = RED;
            } else {
              this.next[idx] = Math.random() < 0.5 ? RED : GREEN;
            }
          }
        }
      }
    }
    const temp = this.current;
    this.current = this.next;
    this.next = temp;
  }
  randomize(density = 0.3) {
    for (let i = 0;i < this.current.length; i++) {
      if (Math.random() < density) {
        this.current[i] = Math.random() < 0.5 ? RED : GREEN;
      } else {
        this.current[i] = DEAD;
      }
    }
  }
  clear() {
    this.current.fill(DEAD);
  }
  toString() {
    let result = "";
    for (let y = 0;y < this.height; y++) {
      for (let x = 0;x < this.width; x++) {
        const cell = this.current[this.getIndex(x, y)];
        if (cell === RED)
          result += "R";
        else if (cell === GREEN)
          result += "G";
        else
          result += "·";
      }
      result += `
`;
    }
    return result;
  }
}
export {
  RED,
  GameOfLife,
  GREEN,
  DEAD
};
