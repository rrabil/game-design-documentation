---
description: "The seven parts of the story as activity diagrams, with quests, decision points, and the branching ending."
---

# 6 Story Structure

The story structure has seven main chapters or parts, each of which is illustrated by the activity diagrams below. Within each diagram, the structure is broken down by major activities or quests the player must complete to beat the game. Note that as a result of branching narrative, Part 7 has two subparts. Also note that between quests, the PC generally has an unlimited amount of time to explore unlocked levels or locations.

## 6.1 Part 1: Escape from Prison Darkhenge

Prison Darkhenge is where the game starts. The PC wakes up one day, and the door to the cell is mysteriously open. The PC must find a key to unlock the uppermost door of the prison.

<figure markdown="block">
<figcaption>Figure 1: Activity diagram for escaping from Prison Darkhenge</figcaption>

```mermaid
flowchart LR
    S{{"START<br>Wake up from drugged state to find<br>prison cell door mysteriously open"}} --> A[Find spear] --> B[Fight the lion] --> C["Get key: fight,<br>sneak, talk, or faith"] --> D[Exit prison] --> F((FINISH))
```

</figure>

## 6.2 Part 2: Get assassination quest from Emperor

After escaping from the prison, the PC emerges into the palace bailey to find a squadron of soldiers waiting for him. Tigellinus takes the PC to Nero, who then gives the PC the quest to assassinate the apostle Paul in exchange for the freedom of the PC and the PC’s sister. Before setting out, the PC talks with his sister, Bellicia, for a little while.

<figure markdown="block">
<figcaption>Figure 2: Activity diagram for getting the quest from Nero</figcaption>

```mermaid
flowchart LR
    S{{"START<br>Emerge from prison to meet<br>a squadron of soldiers"}} --> A[Meet Tigellinus] --> B[Meet Nero] --> C[Get quest] --> D[Talk with sister]
    F((FINISH)) <--> G[Exit palace] <--> E[Get first lead] <--> D
    %% The bottom row reads right to left. Each <--> keeps only its left arrowhead.
    linkStyle 4,5,6 marker-end:none
```

</figure>

## 6.3 Part 3

<span class="redacted">Redacted</span>

## 6.4 Part 4

<span class="redacted">Redacted</span>

## 6.5 Part 5

<span class="redacted">Redacted</span>

## 6.6 Part 6

<span class="redacted">Redacted</span>

## 6.7 Part 7

<span class="redacted">Redacted</span>
