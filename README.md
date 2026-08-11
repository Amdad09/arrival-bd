# ArriveBD — Bangladesh Arrival Assistant

A portfolio-quality MVP concept for first-time visitors to Bangladesh.

## Product focus

The product solves one focused problem:

> “I just landed in Bangladesh. What should I do next?”

Core flows:
- Arrival planner
- Personalized first-hours checklist
- Transport guidance
- Help center

## Stack

- React
- Vite
- React Router
- Tailwind CSS
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

## Production data warning

This is an MVP UI prototype. It intentionally does **not** invent live prices, phone numbers, route times, availability or official claims.

Before production:
1. Connect authoritative sources.
2. Add verification timestamps.
3. Add a backend/content management layer.
4. Add current transport/provider data only where legally and technically appropriate.
5. Add real emergency/embassy/hospital information after verification.
6. Add analytics and error monitoring.
7. Test with actual foreign visitors.

## Emergency resource layer

The help center now includes official Bangladesh emergency resources:
- National Emergency Service: 999
- Fire Service: 102
- Government information/services: 333

The app links these to official Bangladesh government/police source pages and uses a `tel:` action for 999.

## Transport decision layer


The transport page now asks for destination and traveler context, then gives a simple decision-oriented recommendation.
It also links to official HSIA pages for airport car rental and shuttle information.

## Verified-source layer

The MVP now includes an **Airport essentials** page based on current official HSIA pages for:
- help desks
- Wi-Fi
- SIM services
- currency exchange
- airport car rental

The UI links directly to the official source pages and explicitly labels the information as source-backed rather than live.

## Routes


- `/`
- `/planner`
- `/plan`
- `/transport`
- `/help`
- `/airport`
- `/about`


## Latest product layer

The arrival planner is now a three-step onboarding flow and personalizes the result using:
- first-time vs returning visitor
- normal vs late/tired/family arrival
- destination
- optional notes

A source registry has also been added under `src/data/sources.js` to prepare for a future backend/CMS.


## Pre-arrival readiness layer

Added a `Before you fly` checklist covering passport, entry permission, onward/return booking, destination details, payment backup, and offline essentials.

The UI deliberately avoids giving a universal visa answer. Bangladesh Special Branch's Visa on Arrival page is linked as the authoritative source, and nationality/purpose should be collected before any personalized eligibility logic is added.


## One-click local start (Windows)

If Node.js is already installed, double-click `setup-and-run.bat`.
It installs the project dependencies and starts the Vite development server.

`start.bat` skips installation when `node_modules` already exists.

## Deployment

`vercel.json` is included so the React Router routes work correctly on Vercel.
The project does not require an API key or external database for the current MVP.

The only step that cannot be performed inside this ZIP is installing Node.js on the user's own computer or signing into a hosting account, because those actions require access to the user's machine/account.
