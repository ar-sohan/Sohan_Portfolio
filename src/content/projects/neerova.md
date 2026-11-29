---
title: "Neerova"
summary: "A safety-checked AI system that plans night-time aeration and feeding for fish ponds, with IoT devices on the farm."
year: 2026
type: "Software architecture"
role: "Planning agent and safety layer, team of 4"
stack: ["TypeScript", "Node.js", "Express", "MQTT", "ReAct agent", "RAG"]
cover: ./covers/neerova.png
coverAlt: "Neerova architecture: planning agent, safety layer, farm edge box and pond nodes"
code: "https://github.com/ar-sohan/neerova"
featured: true
order: 3
---

## Overview

Fish farmers can lose a whole pond in one night when dissolved oxygen drops, but running aerators all night is expensive. Neerova, from নীর (water), plans the cheapest aeration that keeps fish safe. We built it over a semester for CSE 4273, Software Architecture & Design Patterns, at AIUB, in a team of four.

At dusk a **planning agent** proposes a night plan for each pond. A deterministic **safety layer** checks it against a pessimistic oxygen forecast and approves, repairs or rejects it. The farm's **edge box** runs the approved schedule, and each **pond node** keeps a local reflex in case everything else fails. Farmers get the plan, its electricity cost and any alerts by push notification, SMS or voice call, in Bangla.

## My part

I owned the planning agent and the safety checker.

- **The agent** is a ReAct-style planner with tools, memory, a step budget and guardrails, and it can run with different levels of autonomy.
- **The safety layer** is a set of rules that are open for extension: a new rule is a new class, with no changes to the checker (the open–closed principle).
- **Plans** are assembled with a Builder, so every plan that leaves the agent is complete and valid.

## Architecture, week by week

Each week added one architectural idea on its own branch, tagged so any week can be checked out:

- SOLID foundations, layered MVC and creational, structural and behavioural design patterns
- Event broker, circuit breaker, retries and a fallback planner
- Bulkheads, timeouts and consistent-hash sharding for scale
- OTP login with JWT, API keys for edge devices, rate limiting and caching
- MQTT messaging, edge buffering and a hash-chained log of every decision
- C4 diagrams, 20 architecture decision records and a mini-ATAM review

The backend ships with 126 tests and a simulation that compares planning strategies.
