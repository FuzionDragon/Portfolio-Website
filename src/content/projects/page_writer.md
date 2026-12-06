---
title: "Page Writer"
description: "A powerful keyboard focused note-taking application geared towards making short and spontaneous notes."
repo: "https://github.com/FuzionDragon/Page_Writer"
status: live
---
# Page Writer

A powerful keyboard focused note-taking application geared towards making short and spontaneous notes.

[GitHub Link](https://github.com/FuzionDragon/Page_Writer)

## About

### Concept

For some of my ideas that I come up with I want to immediately note them down with as little friction as possible.

Although I love using Obsidian, and despite there possibly being a plugin out there to solve my issue, whenever I have an idea for a specific project or future game idea I need to search in my database of notes that specific document, and then afterwards scroll to the end of that document to add on that idea.

This is where I came up with the idea of Page Writer, a notetaking application which would quickly and efficiently create short notes that would automatically be assigned to their respective notes.

### Chosen Tech Stack

I wanted to use Tauri as I quite liked using it in the past with Rust and SolidJS.

Although I wanted to use Rust for the backend, the front-end took a bit of time to think about primarily due to multiple factors like interest as well as how well used they were in the industry. From what I remember, I considered Svelte, SolidJS, and even HTMX. In the end however, I ended up going with vanilla JavaScript upon running into the frustration of having my previous Tauri project using SolidJS and Tailwind for its frontend breaking due to dependency issues. My main goal was to keep the project minimal with as few dependencies as needed. At the time, I was interested in learning vanilla JavaScript, despite using TypeScript for my previous Tauri project, and also SCSS when learning of SASS (opting for SCSS instead of SASS due to being more familiar with standard CSS).

Of course, I needed a method of storing my notes in a way that could easily be manipulated so I opted for SQLite, like most of my other projects.

As Page Writer will be very keyboard focused there would be lots of key-binds to remember and use, so I needed a way for a user to tweak these too. Of course a dedicated menu is a no-brainer but in its current state I have decided to opt for a simpler implementation of having a plain text file be how the user configures Page Writer. I originally thought about using JSON, but then opted for the more human-readable TOML format due to how easy it is to understand, even for those who haven't used it before.

### Key Features

The first immediate idea was to have the application follow the idea of snippets and documents, where multiple snippets grouped together form a document (and multiple documents form a corpus).

One of the ways to add 'snippets' is through 'marking' a specific document, to which all new notes are automatically appended onto it. The other way is to simply assign the name as you write a snippet, both specified in the title bar or when a title header is written in this first snippet, to which is then added to an existing document or used to create a new one.

I wanted markdown rendering, so currently the implementation for this is via a dedicated viewing page for a selected document, where you can also manage their respective snippets too. In the future this might be changed to feel more intuitive and simple through merging both menus, although that will need to be brainstormed in later on.

When it comes to how all of this snippet and document management is done, I simply use SQL statements on a SQLite database that holds all the user data. This format provides easier manipulation of the user data for all of the desired management and queries of snippets and documents that a plain text file couldn't. Of course, plain text markdown export and import features are planned for the future.

Finally, one last important feature is data syncing between devices. This was in the works for a couple months due to both studies and also difficulty with managing both Linux and Android related factors, primarily file permissions and general filesystem issues.

In the end, this requirement was fulfilled. Local network data syncing, as well as data backup, is a working feature that uses TCP and UDP network protocols to both detect client devices running Page Writer (when both are in the process of data syncing) and then sending over their respective data to be synced and made up to date.

The implementation of the required backup system allows the easy addition in the future for multiple databases to be employed, although I still need to research in regards to menu dialogs to allow the user to easily choose where they want to save them. Thankfully, it seems there is a Tauri plugin for this which is also cross-platform compatible (which is very fortunate).

## Languages and Technologies

### Programming Languages
- Rust
- JavaScript
- HTML
- SCSS / SASS

### Technologies
- Tauri
- Vite
- Git
- GitHub
- TCP / IP and UDP Network Protocols
- NPM / Cargo
