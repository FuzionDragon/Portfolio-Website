---
title: "Linux CLI Learning Tool For Beginners"
description: "A Linux command line learning tool for beginners, with gamification and UX patterns implemented, done as part of my dissertation."
repo: "https://github.com/FuzionDragon/dissertation_project"
status: live
---
# Dissertation Project

A Linux Command-Line Learning Tool (with gamification and common UX patterns from existing solutions), built as part of my university dissertation.

[GitHub Link](https://github.com/FuzionDragon/dissertation_project)

## About

This project was done as part of my university dissertation, where I was given a general software engineering template that provided a solution to a problem. I immediately came up with the idea of creating a tool to teach the Linux command line, a skill that is very useful in a time when the usage of Linux desktops are rising.

However, it is quite daunting due to how minimal and different it is compared to the typical GUI forward interfaces most users are familiar with, and so I wanted to build a tool to help a new user (even non-technical ones) be familiar with navigating their filesystem in the CLI as well as learning essential commands that they will be using regularly.

## Development

When presenting this idea to my project supervisor we discussed ways to expand upon the idea - which lead to the addition of gamification / game-like elements and common UX patterns found in existing CLI tools. These features and decisions made were backed up by reviewed literature of existing CLI learning tools and also papers on the effectiveness of gameification in teaching tools.

After gathering the requirements from the literature review came the design of the overall software architecture. There were two main ways to go about building the learning tool that me and my supervisor discussed: a website based solution or a completely CLI based tool.

Both were perfectly valid, having respective strengths and weaknesses:

*   Web Based: Easy to distribute, both in the context of software deployment but also for use in user research purposes (where a more portable solution can allow for more participants). However, it is hard to replicate a real Linux terminal environment inside a website, which would eat up precious time needed for the report and end-user evaluation.
*   Linux CLI Based: Hard to distribute, meaning less participants are likely to be gathered for end user study, but also potentially unsafe due to being based in a real CLI environment (if implemented in that way). However, it would be simpler to implement compared to a whole website solution, allowing the leverage of technologies like Bash to allow control over what the user can do in a real CLI environment.

In the end, I went with the CLI approach due to personally believing it to be more appropriate to teach the CLI in a real environment compared to a simulated one (with literature backing it up). Technologies used were Rust (both due to familiarity with the language and eco-system but also its popularity in lots of open-source CLI tools), and Bash (for use in a custom configuration file with scripting and as a CLI shell).

## Testing and Evaluation

To ensure reliability, unit testing was implemented with as many key functions as possible, with manual testing done to cover anything else.

In order to evaluate the project and if it fulfilled the requirements set user testing was carried out.

The user study was decided based on simplicity, as I didn't have too much time left after finishing the implementation. So, the participant would given a pre and post problem sheet based on the lessons they were taught by the learing tool (which includes CLI commands like 'ls' and 'cd'). The participant would also be given a questionnaire, with both open and closed questions, to gather findings regarding their user experience, fun, and overall feeling of learning from the tool.

## Findings and Feedback

Based on the findings, the learning tool proved effective in teaching the participants (all selected based on their lack of experience with the CLI) the commands and topics, however the lessons themselves as well as the constraints of the study overwhelmed most of the participants with too more information at once. This showed that slower pacing would be beneficial in the future. There was also the issue with some participants simply not finding any fun in the lessons, a subjective issue that could be alleviated but likely impossible to resolve.

These findings are valuable and will be useful when revisiting the development of the learning tool.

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
