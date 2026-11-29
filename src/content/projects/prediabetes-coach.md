---
title: "Prediabetes AI coach"
summary: "Thesis prototype of an LLM coach that remembers each person, estimates diabetes risk and chooses when to nudge."
year: 2026
type: "Research"
role: "Thesis researcher"
stack: ["Python", "CatBoost", "scikit-learn", "LLMs", "SQLite", "Pydantic"]
cover: ./covers/prediabetes-coach.png
coverAlt: "Prediabetes coach pipeline: chat, feature extraction, risk model, memory, adaptive intervention, safety"
code: "https://github.com/ar-sohan/Prediabetes_Prediction"
featured: false
order: 4
---

## Overview

Prediabetes can often be reversed with lifestyle changes, but most people never get consistent coaching. My thesis asks whether an LLM chat agent can help, if it is grounded in a real risk model, remembers people across sessions and knows when to step in.

## How it works

- **Risk model.** Six base models are combined into an ensemble, selected on validation data only, calibrated and then tested once. A second version uses only features that can realistically come up in a chat.
- **Learning from conversation.** The agent extracts structured health features from what people say. Anything not stated stays empty instead of being guessed, and every value is validated.
- **Memory.** A hybrid SQLite memory carries context between sessions, with variants for ablation studies and support for deleting a user's data.
- **Just-in-time interventions.** A JITAI policy decides when and how to nudge, compared against no nudges, random nudges and fixed schedules.
- **Safety.** Guardrails catch crises, eating-disorder signs, emergencies and requests for a diagnosis before the model replies.

## Experiments

Five experiments test feature extraction from chat, a memory ablation over 20 simulated people across six sessions, robustness to missing data, intervention policies and safety. The literature review behind it spans eight areas, from prediabetes prediction and continuous glucose monitoring to agentic AI and long-term memory.
