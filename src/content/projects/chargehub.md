---
title: "ChargeHub"
summary: "A marketplace where EV drivers in Dhaka book parking and charging bays in local garages, by the hour."
year: 2026
type: "Full-stack web app"
role: "Full-stack developer"
stack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "Docker"]
cover: ./covers/chargehub.png
coverAlt: "ChargeHub booking lifecycle, from payment hold to completed session"
code: "https://github.com/ar-sohan/ChargeHub_backend"
links:
  - label: "Frontend code"
    href: "https://github.com/ar-sohan/Chragehub_Frontend"
featured: true
order: 1
---

## Overview

Electric cars are arriving in Dhaka faster than places to park and charge them. Meanwhile, plenty of garages have empty bays during the day. ChargeHub connects the two: **garage owners** list parking and charging bays with connector type, power and hourly price, **drivers** find a garage nearby, book a time window and pay, and **technicians** pick up maintenance jobs when a bay breaks. **Admins** approve garages, verify payments, and handle refunds and payouts.

It's two apps: a NestJS API and a Next.js 16 web app with React 19, Tailwind CSS 4 and TanStack Query.

## The hard parts

A booking marketplace is mostly about money and time, and both have to be exactly right.

- **No double bookings.** A PostgreSQL exclusion constraint on each bay's time range makes overlapping bookings impossible at the database level, and a Redis lock per bay turns races into a friendly "already taken" message. Ten drivers booking the same bay at once produce exactly one booking.
- **Money that adds up.** Each booking stores a price snapshot. Owners get an append-only ledger, payouts are serialised per owner with an advisory lock, and a bKash or Nagad transaction ID can only be used once.
- **Payments that fit Bangladesh.** Cards go through a hosted checkout with HMAC-signed webhooks. For bKash and Nagad, drivers submit their transaction ID and an admin verifies it before the booking is confirmed.
- **Background work that survives restarts.** Expiring unpaid holds, reminders, no-show checks, emails and webhook retries run as BullMQ jobs instead of timers.

## How a booking works

Drivers pick a window on a 15-minute grid, from 30 minutes up to 12 hours. The bay is held while they pay, and an unpaid hold expires on its own:

> Pending payment → payment review → confirmed → checked in → completed

Cancelling two or more hours ahead refunds 100%, later cancellations 50%. Once a session is over and the payment is verified, the money settles into the owner's ledger and they can request a payout to bKash, Nagad or a bank account.

## Security and operations

- Short-lived JWT access tokens and rotating refresh tokens in httpOnly cookies, with reuse detection.
- Roles cached in Redis and evicted on change, so suspending an account takes effect immediately.
- Read-through Redis caching for garage search, with versioned keys for instant invalidation, falling back to the database if Redis is down.
- Live availability updates over Socket.IO, rate limiting, structured logs, health checks and an audit log of every admin action.
