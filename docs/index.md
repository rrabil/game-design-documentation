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

I wrote this design document in 2011 as a Word file, shared as a [31-page PDF](https://portfolio.richardrabil.com/files/Rabil-High-Level-Game-Design-Document-Calydon-Redacted.pdf). This 2026 web edition presents it the way a design team might keep a living spec.

![The 2011 31-page PDF document, and the 2026 web edition shown on a desktop browser and a phone](images/transformation-light.png#only-light)
![The 2011 31-page PDF document, and the 2026 web edition shown on a desktop browser and a phone](images/transformation-dark.png#only-dark)

### Summary of changes

The sections follow the same order as the original. Here is what changed:

- **Format:** The document is now a set of plain Markdown files in a Git repository, not a Word file.
- **Website:** [MkDocs](https://www.mkdocs.org/) builds the site with the [Material](https://squidfunk.github.io/mkdocs-material/) theme, which I selected for its simple, clean, functional presentation. GitHub Pages publishes it automatically each time a change is saved.
- **Diagrams:** The story diagrams in Section 6 are written as text with [Mermaid](https://mermaid.js.org/), so they can be edited like the rest of the document.
- **Setting:** The story now takes place in Rome under Nero, not in the fictional city of Romera.
- **Characters:** Everyone is human, and many characters have new names and backgrounds.
- **Technology:** The game is a standalone game built in Godot, not an add-on for *Neverwinter Nights*.
- **Gameplay:** Combat is turn-based. The main character grows by what the player does, not by a fixed class.
- **Art:** The game is painted in 2-D and seen from the side, not in 3-D.
