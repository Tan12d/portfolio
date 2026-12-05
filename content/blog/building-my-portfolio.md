---
title: Building my portfolio: a site you can play with
date: 2026-12-02
summary: What's inside tanmoydas.runs-on.dev, how it's built, and the bugs that taught me the most.
tags: Next.js, React, Portfolio, Web design
cover: /blog/building-my-portfolio/cover.webp
---

# Building my portfolio: a site you can play with

Most portfolios are a page you read. I wanted mine to be a place you explore: a site with a terminal, games, a 3D pet that opens a chatbot, a cursor you can measure things with, and a footer that knows what song I'm listening to.

This post walks through what's on the site, how it's put together, and a few bugs that taught me more than the features did.

## The stack
- **Next.js 16** (App Router, Turbopack) and **React 19**
- **TypeScript** everywhere
- **Tailwind CSS v4**, with my own design tokens for colour, type and motion
- **Server routes** for anything that needs a key, so no secret ever reaches the browser

Everything is a server component by default. Interactive pieces opt in to the client, and heavy ones (WebGL, the 3D model viewer, hand tracking) load only on the page that needs them.

## First impressions

The first visit starts with a glass "start" key and a photo loader that zooms into the site. After that you get the **liquid-metal navbar** (a metallic TD monogram on a chrome pill) at the top and an **app-style dock** at the bottom with every page, sound and music toggles, a cursor switch and the theme toggle.

A few things work everywhere:

- **Ctrl K** opens a search palette for every page and blog post.
- **Page shortcuts:** press G, then a letter (H home, A about, P projects, B blog and so on).
- **Voice commands:** turn on the mic in the dock and say "go to projects" or "dark mode".
- **Eight languages:** Home, About, Projects, Contact and Uses are also in Hindi, Bengali, French, Chinese, German, Russian and Japanese.
- **Offline:** after one online visit, pages you've opened still load without a connection.
- **Accent picker:** visitors can change the site's accent colour.

## Two cursors

By default the cursor is a squishy jelly dot that turns into a labelled pill over links. Flip the switch in the dock and it becomes a **drafting cursor**: a CAD-style crosshair with rulers along the edges and a live x/y readout. Drag on empty space to measure a distance and angle, or click to drop a coordinate pin.

## Pages worth a visit

- **Home:** a mascot that watches your cursor, an ASCII donut spinning in a terminal window, and selected work.
- **Projects:** numbered exhibit cards with tilted 3D browser-window screenshots.
- **Explore:** every page in one bento grid. Each tile tilts toward your cursor, lights its edge in lime where the pointer is, and shows a big outlined index number.
- **Games:** Rock Paper Scissors and a typing test, built as dark arcade cabinets. The RPS hands are pixel art that shake through a "ROCK · PAPER · SCISSORS · SHOOT!" countdown. The typing test has a pixel invader that races a track as you type, live WPM and accuracy, and a rank when you finish.
- **Gesture Lab:** move and rotate 3D shapes with your hands through the webcam (MediaPipe, all in the browser).
- **AR View:** a 3D scene you can place in your room on a phone.
- **Terminal:** explore the site by typing commands.
- **Dashboard:** my WakaTime coding time, problem-solving stats and GitHub activity.
- **Guestbook:** notes from visitors as a pile of airmail envelopes.
- **Gallery:** twelve generative art pieces, each drawn by a short Python program.

## The footer

The footer packs in a few live things:

- **Now playing:** the song I'm listening to, with its album cover.
- **Jamshedpur's clock and weather.**
- **A carbon meter** that estimates the CO₂ of your visit in the browser and grades it from A+ to F.

## Lessons from the bugs

The features were fun. The bugs were where I learned something.

### 1. "Free" APIs can change under you

Now Playing used to read from Last.fm. One day it simply stopped. The API now answered:

> Pro Required - The owner of this API key must have an active Pro subscription to call this method

Spotify's own "currently playing" API wasn't an option either: it now needs the developer app's owner to have Premium. I moved to **ListenBrainz**, a free and open-source service, fed by a scrobbler app. The site only reads my public listening data, so it doesn't even need a key.

Then the card kept vanishing. The server's first connection to ListenBrainz sometimes took over six seconds, and my six-second timeout gave up. The fix was two lines: wait a bit longer, and if the service still fails, keep showing the last song instead of hiding the card. Any outside service will be slow or down at some point, so plan for it.

### 2. Invisible boxes eat clicks

The dock and the navbar each sat inside an invisible wrapper as wide as the screen. Those wrappers caught the mouse along the whole top and bottom strip, not just on the dock or the pill. A button that scrolled into that strip couldn't be clicked, and the drafting cursor saw the bar instead of the page. The fix was one CSS property: let the wrapper pass the pointer through (`pointer-events: none`) and turn it back on for the bar itself.

### 3. Small gaps close menus

Moving the mouse from a navbar label down to its dropdown closed the dropdown. Between them was an 8 px gap that didn't belong to the menu, so crossing it counted as leaving. Turning the gap into padding inside the panel fixed it.

### 4. Bright colours need a light-mode plan

The site's accent is a bright lime. It glows on dark backgrounds and almost disappears on white. The drafting cursor drew in that lime, so in light mode you couldn't see it. Light mode now uses a darker shade of whatever accent is active.

## Things I care about

- **Privacy:** no tracking cookies, no stored IP addresses, no ad trackers. The privacy page lists every feature and what it touches, in plain words.
- **Accessibility:** animations respect "reduce motion", games work with the keyboard, and charts have text versions.
- **Keys stay on the server:** every third-party service is called from a server route.

## What's next

The site keeps growing, one experiment at a time. If you want to see how any of it works, try the terminal, or say hi on the contact page.
