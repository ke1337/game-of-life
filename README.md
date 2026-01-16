# Game of Life

A Conway's Game of Life implementation with two variants: a TypeScript library and an interactive HTML visualization.

## Overview

This project contains two implementations of Conway's Game of Life:

1. **TypeScript Library** (`game-of-life.ts`) - A reusable TypeScript class with a genetic twist (red and green cells)
2. **HTML Visualization** (`game-of-life.html`) - A standalone interactive web application

## Setup

### Prerequisites

- **Bun** runtime for the TypeScript version
- A modern web browser for the HTML version

### Installation

No installation required. The files are standalone and can be used directly.

## Usage

### TypeScript Library

The TypeScript implementation features a genetic variant where cells can be red or green, and new cells inherit colors based on their neighbors.

```typescript
import { GameOfLife, DEAD, RED, GREEN } from "./game-of-life";

// Create a game instance
const game = new GameOfLife(80, 60);

// Randomize the grid
game.randomize(0.3);

// Step the simulation
game.step();

// Print the grid to console
console.log(game.toString());

// Clear the grid
game.clear();
```

#### Running the TypeScript Version

```bash
# Run the TypeScript file directly
bun run game-of-life.ts
```

#### Features

- **Genetic inheritance**: New cells born from 3 neighbors inherit the dominant color (red or green) from their neighbors
- **Toroidal grid**: The grid wraps around on all edges
- **Efficient storage**: Uses `Uint8Array` for memory efficiency
- **Cell states**: DEAD (0), RED (1), GREEN (2)

### HTML Visualization

The HTML version provides a fully interactive visual experience with controls and patterns.

#### Running the HTML Version

Simply open the HTML file in your browser:

```bash
# On macOS
open game-of-life.html

# On Linux
xdg-open game-of-life.html

# On Windows
start game-of-life.html
```

Or serve it with a local server:

```bash
# Using Python
python -m http.server 8000

# Using Bun
bun run --bun game-of-life.html
```

#### Features

- **Interactive controls**: Start, stop, step, clear, and randomize
- **Speed control**: Adjust simulation speed from 1-60 fps
- **Click to draw**: Click or drag on the grid to toggle cells
- **Predefined patterns**: Glider, Blinker, Pulsar, and Gosper Gun
- **Statistics**: Live generation and population count
- **Responsive design**: Works on different screen sizes

#### Controls

- **Start**: Begin the simulation
- **Stop**: Pause the simulation
- **Step**: Advance one generation
- **Clear**: Reset the grid
- **Randomize**: Fill grid with random cells
- **Speed slider**: Adjust simulation speed
- **Pattern buttons**: Load classic Game of Life patterns

## Rules

The simulation follows Conway's Game of Life rules:

1. **Underpopulation**: A live cell with fewer than 2 neighbors dies
2. **Survival**: A live cell with 2 or 3 neighbors lives
3. **Overpopulation**: A live cell with more than 3 neighbors dies
4. **Reproduction**: A dead cell with exactly 3 neighbors becomes alive

In the TypeScript version, newly born cells inherit colors based on their neighbors' genetic makeup.

## License

This project is part of the opencode package.
