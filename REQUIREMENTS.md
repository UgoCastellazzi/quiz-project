# Requirements: What's Your Coffee Personality?

## Overview
A 5-question pop culture personality quiz that determines which of 3 coffee personalities the user is.

## Quiz Flow
1. User sees one question at a time with 3 answer options
2. After answering all 5 questions, the result screen is shown
3. User can restart from the result screen

## Questions
5 questions, each with 3 answer options mapping to one personality.

## Personalities
- **Bold Adventurer** → Double Espresso — "You live for intensity."
- **Sweet Enthusiast** → Caramel Latte — "Life's too short for bitter."
- **Social Butterfly** → Cappuccino — "Coffee is better with company."

## Result Logic
- Tally answers by personality type
- Pick the personality with the most votes
- Tie-breaker: first personality with max votes wins (bold > sweet > social)

## Visual Style
- Minimal & clean: lots of whitespace, black/white typography
- No icons, no images
- Background: gray-50
- Card: white, subtle border and shadow, max-width ~500px, centered
- Progress: thin black bar + "X / 5" counter
- Answers: bordered rows, hover highlight
- Buttons: solid black, full width

## Screens
1. **Quiz screen** — question + 3 clickable answer rows + progress indicator
2. **Result screen** — personality name, coffee drink, tagline, "Take it again" button
