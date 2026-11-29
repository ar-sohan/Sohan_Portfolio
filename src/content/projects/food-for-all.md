---
title: "Food For All"
summary: "A three-tier Web API that lets restaurants hand over surplus food for staff to collect and distribute."
year: 2026
type: "Backend API"
role: "Backend developer"
stack: ["C#", "ASP.NET Core", "Entity Framework Core", "SQL Server", "AutoMapper"]
cover: ./covers/food-for-all.png
coverAlt: "Food For All flow: restaurant request, employee pickup, distribution"
code: "https://github.com/ar-sohan/Food_For_All"
featured: false
order: 6
---

## Overview

Restaurants throw away food every night that could feed someone. Food For All is a backend for an organisation that collects that surplus and distributes it. Restaurants post a **collection request** describing the food and how long it will keep, an **employee** accepts it and picks it up, and every **distribution** is recorded with the date, location and quantity handed out.

## How it's built

I structured it as a classic three-tier architecture, with each layer in its own project:

- **Data access layer:** Entity Framework Core with SQL Server, plus one repository per entity: restaurants, employees, collection requests and distributions.
- **Business logic layer:** services that hold the rules, such as accepting a request or updating its status, with AutoMapper translating between database entities and API models.
- **API layer:** ASP.NET Core controllers exposing REST endpoints to list, add and accept requests and to record distributions.

Keeping the layers apart means the API never touches the database directly, so the storage or business rules can change without breaking clients.

## Related projects

I've used the same three-tier pattern for a tournament management API (teams, players, coaches and tournaments) and an inventory system, and built an MVC app for a blood bank with donor management and donation reports.
