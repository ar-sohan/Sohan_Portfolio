---
title: "Research Paper Assistant"
summary: "An AI agent that searches arXiv and writes short literature summaries where every citation is real."
year: 2026
type: "AI agent"
role: "Solo developer"
stack: ["Python", "Ollama", "arXiv API", "Gradio", "BM25", "pytest"]
cover: ./covers/research-paper-assistant.png
coverAlt: "Research Paper Assistant pipeline: search arXiv, read abstracts, write, verify citations"
code: "https://github.com/ar-sohan/Sohan-s_Research_Assistant"
featured: true
order: 2
---

## Overview

Language models are good at sounding like they've read the literature, and bad at citing papers that actually exist. I built this assistant to learn how AI agents work under the frameworks, one milestone at a time. You give it a topic, and it searches arXiv, reads the abstracts and writes a short literature summary with **real, verified citations**.

It runs on a laptop with a local model through Ollama: no GPU or API key needed. It also works with free hosted models (Groq, Gemini) and has a Gradio web interface for sharing.

```
paper-agent "chain of thought prompting" --papers 5
```

## Making citations trustworthy

The core rule: the model can only cite papers the agent actually retrieved.

- Every paper the agent sees is recorded. After the model writes its answer, a citation checker extracts each cited arXiv ID and compares it against that list.
- Citations to papers that were never retrieved are removed, the model gets one round to fix its draft, and the final reference list is **built in code**, not by the model.

## Beyond a single summary

- **Chat with a PDF.** Ask questions about any paper and get answers that cite page numbers. The PDF is split into page-tagged passages and searched with BM25, so it needs no GPU or embedding model.
- **Research team mode.** For a more careful review, four agents hand work to each other: a searcher plans and picks papers, a reader takes notes, a writer drafts, and a critic checks the draft against the notes before the writer revises.

## Measuring it

An evaluation suite runs the agent on 12 test topics and checks citation validity, whether must-find papers were found, step counts, arXiv calls and time. An LLM judge scores faithfulness and coverage, and unit tests cover the citation checker, tool dispatcher and arXiv client.
