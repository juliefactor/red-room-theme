# Red Room

![The Red Room backdrop: red curtains over a black-and-cream chevron floor, with an owl perched on a glowing floor lamp](assets/preview.svg)

*The backdrop with the conversation about 70% full. The lamp starts dim and brightens as the context window fills.*

A Twin Peaks inspired look for Claude Code sessions in the Claude desktop and mobile apps: red velvet curtains, a black-and-cream chevron floor, cream serif type on oxblood, and a low, slow ambience with soft bells.

An owl sits on a floor lamp in the corner. As the conversation's context window fills, the lamp burns brighter and wider and the owl's eyes glow stronger. Lines appear at 50%, 75% and 90%. Dark mode only; the terminal draws no themes.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install red-room --marketplace juliefactor/red-room-theme
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```bash
claude plugin install red-room --marketplace juliefactor/red-room-theme
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `juliefactor/red-room-theme`, then Add plugin.

The theme appears once a session starts (after its first message). Another plugin that calls `$.theme.clear()` at session start will wipe it.
