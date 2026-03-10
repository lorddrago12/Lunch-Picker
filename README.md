## Lunch Picker Program

The **Lunch Picker Program** is a small JavaScript project that helps you manage a list of lunch options. You can add and remove items from the menu and randomly select a lunch from the available options.

### Features

- **Add lunch to end**: Append a new lunch item to the end of the menu with `addLunchToEnd`.
- **Add lunch to start**: Insert a new lunch item at the beginning of the menu with `addLunchToStart`.
- **Remove last lunch**: Remove the last item from the menu with `removeLastLunch`.
- **Remove first lunch**: Remove the first item from the menu with `removeFirstLunch`.
- **Pick random lunch**: Randomly select a lunch item from the menu with `getRandomLunch`.
- **Show lunch menu**: Display all current lunch options with `showLunchMenu`.

### Files

- `app.js` – Contains the `lunches` array and all the lunch-management functions.
- `instructions` – Original lab instructions and user stories that the app implements.

### Getting Started

#### Prerequisites

You only need:

- A recent version of **Node.js**, or
- A modern **web browser** (to run the code in the developer console).

#### Running with Node.js

1. Open a terminal in the project folder:
   - `c:\Users\Hp\Desktop\Coding Porjects\ Lunch Picker Program`
2. Run Node with the file:

   ```bash
   node app.js
   ```

3. You can also open a Node REPL to experiment:

   ```bash
   node
   ```

   Then paste the contents of `app.js` into the REPL and press Enter.

#### Using in a Browser Console

1. Open `app.js` in a text editor.
2. Copy all of its contents.
3. Open your browser’s Developer Tools (usually F12 or Ctrl+Shift+I).
4. Go to the **Console** tab and paste the code, then press Enter.

Now you can call the functions directly in the console.

### API Reference

All functions work with the `lunches` array defined at the top of `app.js`.

- **`addLunchToEnd(lunches, lunchItem)`**
  - Adds `lunchItem` (a string) to the end of `lunches`.
  - Logs: `"[Lunch Item] added to the end of the lunch menu."`
  - Returns the updated array.

- **`addLunchToStart(lunches, lunchItem)`**
  - Adds `lunchItem` to the start of `lunches`.
  - Logs: `"[Lunch Item] added to the start of the lunch menu."`
  - Returns the updated array.

- **`removeLastLunch(lunches)`**
  - Removes the last item from `lunches` (if any).
  - Logs either:
    - `"[Lunch Item] removed from the end of the lunch menu."` or
    - `"No lunches to remove."` if the array is empty.
  - Returns the updated array.

- **`removeFirstLunch(lunches)`**
  - Removes the first item from `lunches` (if any).
  - Logs either:
    - `"[Lunch Item] removed from the start of the lunch menu."` or
    - `"No lunches to remove."` if the array is empty.
  - Returns the updated array.

- **`getRandomLunch(lunches)`**
  - Picks a random item from `lunches`.
  - Logs either:
    - `"Randomly selected lunch: [Lunch Item]"` or
    - `"No lunches available."` if the array is empty.
  - Returns the selected lunch item (or `undefined` if none).

- **`showLunchMenu(lunches)`**
  - If there are items, logs:
    - `"Menu items: [Lunch Item], [Lunch Item], ..."`
  - If the array is empty, logs:
    - `"The menu is empty."`

### Example Usage

```js
// start with an empty menu
console.log(lunches); // []

addLunchToEnd(lunches, "Pizza");
addLunchToEnd(lunches, "Salad");
addLunchToStart(lunches, "Sushi");

showLunchMenu(lunches);
// Menu items: Sushi, Pizza, Salad

getRandomLunch(lunches);
// Randomly selected lunch: [one of the items]

removeFirstLunch(lunches);
removeLastLunch(lunches);

showLunchMenu(lunches);
```