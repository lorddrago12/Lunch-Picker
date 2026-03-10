# 🥗 Lunch Picker

A simple JavaScript utility for managing and picking lunch menu items. Add, remove, and randomly select lunch options from a list.

## Functions

### `addLunchToEnd(lunches, lunchItem)`
Adds a lunch item to the **end** of the menu array.

```js
addLunchToEnd(lunches, "Pizza");
// → "Pizza added to the end of the lunch menu."
```

### `addLunchToStart(lunches, lunchItem)`
Adds a lunch item to the **beginning** of the menu array.

```js
addLunchToStart(lunches, "Sushi");
// → "Sushi added to the start of the lunch menu."
```

### `removeLastLunch(lunches)`
Removes the **last** item from the menu. Logs a message if the menu is empty.

```js
removeLastLunch(lunches);
// → "Pizza removed from the end of the lunch menu."
```

### `removeFirstLunch(lunches)`
Removes the **first** item from the menu. Logs a message if the menu is empty.

```js
removeFirstLunch(lunches);
// → "Sushi removed from the start of the lunch menu."
```

### `getRandomLunch(lunches)`
Picks and returns a **random** lunch item from the menu. Returns `undefined` if the menu is empty.

```js
getRandomLunch(lunches);
// → "Randomly selected lunch: Tacos"
```

### `showLunchMenu(lunchItems)`
Logs all current items in the menu as a comma-separated list, or a message if the menu is empty.

```js
showLunchMenu(lunches);
// → "Menu items: Sushi, Tacos, Burrito"
```

## Usage Example

```js
const lunches = [];

addLunchToEnd(lunches, "Burrito");
addLunchToEnd(lunches, "Tacos");
addLunchToStart(lunches, "Sushi");

showLunchMenu(lunches);
// → "Menu items: Sushi, Burrito, Tacos"

getRandomLunch(lunches);
// → "Randomly selected lunch: Burrito"

removeLastLunch(lunches);
// → "Tacos removed from the end of the lunch menu."
```

## Notes

- All functions that modify the array do so **in place** and also return the updated array.
- The `lunches` array must be initialized before being passed to any function.
