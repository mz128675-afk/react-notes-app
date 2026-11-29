// Sample notes shown the very first time the app runs.
// Once the user adds, edits or deletes a note, their own notes
// are saved in localStorage and these samples are not shown again.

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR

export function sampleNotes() {
  const now = Date.now()
  return [
    {
      id: 'sample-rest-apis',
      title: 'REST APIs — Study Plan',
      body: 'Part 3: JSON — what it is and how data is written.\nPart 4: fetch() — getting data from an API.\nPart 5: build the Weather App project.\nFinish the Part 2 practice questions first.',
      color: 'blue',
      pinned: true,
      createdAt: now - 2 * DAY,
      updatedAt: now - 2 * DAY,
    },
    {
      id: 'sample-blood-donation',
      title: 'Blood Donation v3 — Exhibition To-Do',
      body: '1. Confirm the clean database import (32 donors, 3 users).\n2. Test the full run on localhost:5173.\n3. Ask Sir for the exhibition date.',
      color: 'green',
      pinned: false,
      createdAt: now - 1 * DAY - 3 * HOUR,
      updatedAt: now - 1 * DAY - 3 * HOUR,
    },
    {
      id: 'sample-project-ideas',
      title: 'Project Ideas — Next Apps',
      body: 'Calculator, Memory Card Game, Digital Clock + Stopwatch, BMI Calculator, Rock Paper Scissors. All in HTML, CSS and JavaScript.',
      color: 'yellow',
      pinned: false,
      createdAt: now - 5 * HOUR,
      updatedAt: now - 5 * HOUR,
    },
    {
      id: 'sample-grocery',
      title: 'Grocery List',
      body: 'Milk, eggs, bread, rice, cooking oil, tea, sugar.',
      color: 'pink',
      pinned: false,
      createdAt: now - 2 * HOUR,
      updatedAt: now - 2 * HOUR,
    },
  ]
}
