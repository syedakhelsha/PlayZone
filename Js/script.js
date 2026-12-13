
// =================================
// PLAYZONE - MAIN JAVASCRIPT
// =================================

// Save a player's highest score
function saveHighScore(gameName, score) {
    const key = "playzone_" + gameName;

    const previousScore = Number(localStorage.getItem(key)) || 0;

    if (score > previousScore) {
        localStorage.setItem(key, score);
    }
}

// Get a player's highest score
function getHighScore(gameName) {
    const key = "playzone_" + gameName;

    return Number(localStorage.getItem(key)) || 0;
}

// Display website welcome message
console.log("Welcome to PlayZone!");


