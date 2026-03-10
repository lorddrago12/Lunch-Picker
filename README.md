# 🥗 Lunch Picker

A lightweight JavaScript utility for managing a lunch menu and randomly picking what to eat. No more decision fatigue — let the code decide!

---

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Running the App](#running-the-app)
- [Features](#features)
- [API Reference](#api-reference)
- [Example Output](#example-output)

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

```bash
node -v  # should print a version number
```

### Installation

Clone the repo and navigate into it:

```bash
git clone https://github.com/your-username/lunch-picker.git
cd lunch-picker
```

No dependencies — pure vanilla JavaScript, nothing to install.

---

## Running the App

To try it out, add some calls to the bottom of `app.js` and run it with Node:

```bash
node app.js
```

### Quick example — paste this at the bottom of `app.js`:

```js
addLunchToEnd(lunches, "Burrito");
addLunchToEnd(lunches, "Tacos");
addLunchToStart(lunches, "Sushi");
showLunchMenu(lunches);
getRandomLunch(lunches);
removeLastLunch(lunches);
showLunchMenu(lunches);
```

Then run:

```bash
node app.js
```

---

## Features

- ✅ Add items to the **start or end** of the menu
- ✅ Remove items from the **start or end** of the menu
- ✅ **Randomly pick** a lunch item
- ✅ **Display** the full current menu
- ✅ Graceful handling of an **empty menu**

---

## API Reference

### `addLunchToEnd(lunches, lunchItem)`
Adds a lunch item to the end of the menu.

```js
addLunchToEnd(lunches, "Pizza");
// Pizza added to the end of the lunch menu.
```

### `addLunchToStart(lunches, lunchItem)`
Adds a lunch item to the beginning of the menu.

```js
addLunchToStart(lunches, "Sushi");
// Sushi added to the start of the lunch menu.
```

### `removeLastLunch(lunches)`
Removes the last item from the menu.

```js
removeLastLunch(lunches);
// Pizza removed from the end of the lunch menu.
```

### `removeFirstLunch(lunches)`
Removes the first item from the menu.

```js
removeFirstLunch(lunches);
// Sushi removed from the start of the lunch menu.
```

### `getRandomLunch(lunches)`
Randomly selects and returns a lunch item from the menu.

```js
getRandomLunch(lunches);
// Randomly selected lunch: Tacos
```

### `showLunchMenu(lunches)`
Prints all current menu items to the console.

```js
showLunchMenu(lunches);
// Menu items: Sushi, Burrito, Tacos
```

---

## Example Output

```
Sushi added to the start of the lunch menu.
Burrito added to the end of the lunch menu.
Tacos added to the end of the lunch menu.
Menu items: Sushi, Burrito, Tacos
Randomly selected lunch: Burrito
Tacos removed from the end of the lunch menu.
Menu items: Sushi, Burrito
```

---
