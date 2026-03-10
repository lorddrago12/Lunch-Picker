const lunches = [];

// 1. Add to the end
function addLunchToEnd(lunches, lunchItem) {
  lunches.push(lunchItem); // .push() modifies the array in place
  console.log(`${lunchItem} added to the end of the lunch menu.`);
  return lunches;
}

// 2. Add to the start
function addLunchToStart(lunches, lunchItem) {
  lunches.unshift(lunchItem); // .unshift() adds to the beginning
  console.log(`${lunchItem} added to the start of the lunch menu.`);
  return lunches;
}

// 3. Remove from the end
function removeLastLunch(lunches) {
  if (lunches.length === 0) {
    console.log("No lunches to remove.");
  } else {
    const removedItem = lunches.pop();
    console.log(`${removedItem} removed from the end of the lunch menu.`);
  }
  return lunches;
}

// 4. Remove from the start
function removeFirstLunch(lunches) {
  if (lunches.length === 0) {
    console.log("No lunches to remove.");
  } else {
    const removedItem = lunches.shift();
    console.log(`${removedItem} removed from the start of the lunch menu.`);
  }
  return lunches;
}

// 5. Pick a random lunch
function getRandomLunch(lunches) {
  if (lunches.length === 0) {
    console.log("No lunches available.");
    return;
  }

  const lunchItem = lunches[Math.floor(Math.random() * lunches.length)];
  console.log(`Randomly selected lunch: ${lunchItem}`);
  return lunchItem;
}

function showLunchMenu(lunchItems) {
  if (lunchItems.length === 0) {
    console.log("The menu is empty.");
  } else {
    console.log(`Menu items: ${lunchItems.join(", ")}`);
  }
}