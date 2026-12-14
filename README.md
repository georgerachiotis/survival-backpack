# 🎒 Survival Backpack

A scenario-based survival strategy game built with React, TypeScript, and Tailwind CSS.

Players must carefully select equipment for different survival scenarios while managing a limited backpack capacity. Every item has a different survival value depending on the environment, making strategic decision-making essential.

## Live Demo

[Play Survival Backpack](https://georgerachiotis.github.io/survival-backpack/)

## Features

- Four unique survival scenarios:
  - 🌲 Lost in the Forest
  - 🏜️ Desert Survival
  - 🏔️ Frozen Mountain
  - 🏝️ Deserted Island
- 12 selectable equipment items
- Weight-based inventory management
- Dynamic backpack capacity indicator
- Scenario-dependent scoring system
- Performance-based survival rankings
- Persistent high scores using localStorage
- Dynamic backgrounds based on the selected scenario
- Responsive design
- Custom Tailwind CSS theme

## Tech Stack

- React
- TypeScript
- Tailwind CSS v4
- Vite
- ESLint
- Web Storage API

## How to Play

1. Select a survival scenario.
2. Choose your equipment.
3. Stay within the backpack's weight limit.
4. Start the survival challenge.
5. Review your score, efficiency, and survival rank.
6. Try different equipment combinations to improve your personal best.

## Project Structure

```text
src/
├── assets/
│   └── backgrounds/
├── components/
│   ├── Backpack.tsx
│   ├── HighScores.tsx
│   ├── ItemCard.tsx
│   ├── ScenarioSelector.tsx
│   └── SurvivalResult.tsx
├── data/
│   ├── items.ts
│   └── scenarios.ts
├── hooks/
│   └── useBackpack.ts
├── types/
│   ├── item.ts
│   └── scenario.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Technical Highlights

- Reusable React components
- Type-safe data models using TypeScript
- Custom hooks for centralized game logic
- State management with useState
- Side effects and persistence with useEffect
- Immutable state updates
- Derived state calculations
- Conditional rendering
- Separation of concerns
- Mobile-first responsive styling

## Getting Started

Clone the repository:

```bash
git clone https://github.com/georgerachiotis/survival-backpack.git
cd survival-backpack
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Educational Purpose

This project was developed as part of the Coding Factory Software Development program at the Athens University of Economics and Business (AUEB).

It demonstrates fundamental React concepts through an interactive strategy game, without requiring a backend or external API.

Survival scores are fictional game mechanics and should not be considered real-world survival advice.

## Author

**Georgios Rachiotis**

[GitHub](https://github.com/georgerachiotis)
