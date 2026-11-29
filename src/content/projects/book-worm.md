---
title: "Book Worm"
summary: "A reading tracker where readers browse books, keep read and wish lists, and chart the pages they've read."
year: 2024
type: "Website"
role: "Frontend developer"
stack: ["React", "React Router", "Tailwind CSS", "Recharts", "localStorage"]
cover: ./covers/book-worm.png
coverAlt: "Book Worm pages-to-read chart with custom bar shapes"
live: "https://bookwormsohan.netlify.app/"
code: "https://github.com/ar-sohan/Book_Worm"
featured: false
order: 5
---

## Overview

Book Worm is a single-page app for people who like keeping track of what they read. You can browse books, open a book to see its details, add it to a **read** or **wish** list, and see the pages you've read as a chart.

## Features

- **Book details** with "read" and "wish" actions, saved in the browser so lists survive a refresh.
- **Listed books** shows your read list and wish list side by side.
- **Pages to read** draws a bar chart with custom-shaped bars, built with Recharts.
- **Hall of fame** and **author pages**, two routes I added beyond the brief: best-selling books, authors and top readers, plus a short profile of each author.
- Fully responsive, from phones to desktops.

## What I learned

This was one of my first React projects with real routing. It taught me how to structure pages around React Router's loaders, how to keep UI state in sync with localStorage, and how far you can customise a charting library before writing your own.
