# Task Dashboard

A React + TypeScript + Vite dashboard for tracking tasks across projects.

## Features
- Kanban-style board (To Do / In Progress / Blocked / Done)
- Stats bar with totals, completion rate, and overdue count
- Pie and bar charts (Recharts) for status and priority breakdown
- Search, status, and priority filters

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  components/    # TaskCard, TaskBoard, StatsBar, Charts
  data/          # Mock data (replace with API calls)
  types/         # TypeScript interfaces
  App.tsx
  main.tsx
```

## Extending
- Replace `src/data/mockData.ts` with `fetch()` calls to a real API
- Add `react-query` for server state management
- Add drag-and-drop with `@dnd-kit/core`
