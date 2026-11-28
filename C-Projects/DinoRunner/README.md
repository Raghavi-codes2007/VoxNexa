# Dino Runner (C)

A lightweight dinosaur runner game that runs in the terminal. It uses standard C only, so no extra game library is required.

## Features
- Jump over incoming cactus obstacles
- Score increases as you survive
- Obstacle movement occasionally speeds up
- Random variation in the next obstacle position
- Quit at any time

## Controls
- `J` then Enter — jump
- Enter — keep running
- `Q` then Enter — quit

## Compile and run

### Windows (GCC / MinGW)
```bash
gcc dino_runner.c -o dino_runner.exe
dino_runner.exe
```

### Linux / macOS
```bash
gcc dino_runner.c -o dino_runner
./dino_runner
```

This is a turn-based terminal version: enter one command for each game step.
