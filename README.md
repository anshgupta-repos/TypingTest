# Typing Test

A minimalist, zero-dependency typing speed test built with vanilla HTML, CSS, and JavaScript.

## Features

- **Multiple Test Modes**:
  - **Timed**: 15s, 30s (default), 60s, and 2m
  - **Word Count**: 10, 25, and 50 words
- **Real-Time Metrics**: Tracks live elapsed/remaining time, word progress, net Words Per Minute (WPM), and keystroke accuracy.
- **Distraction-Free UI**: Automatically dims mode controls while typing and supports automatic light/dark mode based on system preferences (`prefers-color-scheme`) or explicit `data-theme` attributes.
- **Keyboard-First Navigation**:
  - Starts automatically on the first character typed
  - Press `Esc` at any time to restart the current test
  - Press `Enter` on the results screen to start a new test
  - Clicking anywhere outside a button refocuses the input field
- **Accessible & Responsive**: Built with ARIA states (`aria-pressed`), visible focus rings (`:focus-visible`), tabular numbers, and mobile safe-area inset support.

## Project Structure

```text
├── index.html   Markup containing test, results, modes, and input elements
├── style.css    Theme variables, dark mode media queries, and layout styles
└── script.js    Word generation, WPM/accuracy calculation, and event handlers
```

## Getting Started

Open the website through the link:
https://anshgupta-repos.github.io/TypingTest/

## How Scoring Works

- **WPM**: Calculated using standard 5-character word equivalents based on correctly typed characters (including spaces after correctly completed words) divided by elapsed minutes.
- **Accuracy**: Tracks individual character keystrokes and spacebar completions against the target word list.
