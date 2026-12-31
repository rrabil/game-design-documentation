---
title: "Calydon: High-Level Design Document"
description: "Overview of the Calydon game design document, first written in 2011 and updated in 2026, for a narrative adventure set in Nero's Rome."
---

# Calydon: High-Level Design Document

*Calydon* is a narrative adventure set in Rome during the reign of Nero, where a new body of believers, the Christians, has sparked a mass conversion and growing religious strife. The Emperor enlists Brynn Harrowmage, a dangerous prisoner of war from Britain, to assassinate the apostle Paul in exchange for freedom for Brynn and his captive sister.

This design document lays the conceptual foundation for the game: its world, characters, story structure, interface, levels, gameplay, art, and audio.

!!! note "Redacted version"

    Parts of this document are marked <span class="redacted">Redacted</span>. Those passages were removed before the document was shared as a writing sample.

## About this edition

I wrote this documentation in 2011 as a Word file, shared as a [31-page PDF](https://portfolio.richardrabil.com/files/Rabil-High-Level-Game-Design-Document-Calydon-Redacted.pdf). This web edition, made in 2026, presents it the way a design team might keep a living spec: as plain Markdown files in a Git repository, built into a website by [MkDocs](https://www.mkdocs.org/) using the [Material](https://squidfunk.github.io/mkdocs-material/) theme, which I selected for its simple, clean, functional presentation. It is published automatically by GitHub Pages each time a change is saved. In December 2026, I updated the design to match the decisions I have made while developing the game. The sections follow the same order as the original, but the setting, names, technology, and gameplay have changed. The PDF still shows the 2011 design. The story diagrams in Section 6 are now written as text with [Mermaid](https://mermaid.js.org/), so they can be edited like the rest of the document.

![The 2011 31-page PDF document, and the 2026 web edition shown on a desktop browser and a phone](images/transformation-light.png#only-light)
![The 2011 31-page PDF document, and the 2026 web edition shown on a desktop browser and a phone](images/transformation-dark.png#only-dark)
