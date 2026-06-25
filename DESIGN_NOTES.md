# What the Freight v0.2 Design Notes

## Direction change

The original top-down/cute prototype has been replaced by a more immersive third-person 3D direction.

The target feel is:

- realistic enough to feel like a distribution center
- still arcade-friendly and playable in a browser
- funny without becoming childish
- third-person camera behind the forklift
- warehouse ambience, forklift audio, PA-style events, and NPC chatter

## Current MVP mode

Forklift Operator Mode only.

The player drives through a Stuff, Inc. DC, picks up pallets, drops them in correct glowing zones, earns coins/XP, and unlocks levels/upgrades.

## Planned later modes

- Truck Driver: road/traffic delivery gameplay with road ambience
- Store Rush: store floor/backroom rush gameplay with customers
- Mission Mode: combined role chaos

## Dialogue design

Dialogues are not only mission text. NPCs can provide:

- jokes
- lore
- coworker chatter
- tips
- easter eggs
- optional dialogue choices

This helps the warehouse feel alive without turning the game into a training simulator.

## Audio design

This version uses procedural Web Audio sounds instead of audio files:

- warehouse hum
- motor tone
- reverse beep
- horn
- pickup/drop sounds
- collision sounds
- success sound

Future versions can replace these with real recorded warehouse audio.
