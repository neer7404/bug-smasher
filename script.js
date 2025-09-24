// Create the canvas
var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");
canvas.width = 512;
canvas.height = 480;
document.body.appendChild(canvas);

// Load images
var bgReady = false;
var bgImage = new Image();
bgImage.onload = function () {
    bgReady = true;
};
bgImage.src = "background.png";

var bugImage = new Image();
bugImage.src = "bug.png";

// Game variables
var bugs = [];
var score = 0;
var speedInterval = 2500;
var gameSpeed = null;

// Function to reset bug positions
var resetBugs = function (numBugs) {
    bugs = [];
    for (let i = 0; i < numBugs; i++) {
        var bug = {
            x: Math.random() * (canvas.width - 50),
            y: Math.random() * (canvas.height - 50),
            width: 50,
            height: 50
        };
        bugs.push(bug);
    }
};

// Handle mouse click to "smash" bugs
canvas.addEventListener("click", function (e) {
    var mouseX = e.offsetX;
    var mouseY = e.offsetY;

    for (let i = 0; i < bugs.length; i++) {
        var bug = bugs[i];
        if (
            mouseX >= bug.x && mouseX <= bug.x + bug.width &&
            mouseY >= bug.y && mouseY <= bug.y + bug.height
        ) {
            score++;
            document.getElementById("score-display").textContent = "Score: " + score;
            bugs.splice(i, 1);
            break;
        }
    }
    
    if (bugs.length === 0) {
        resetBugs(score % 2 === 0 ? 1 : 2);
    }
}, false);

// Function to move bugs randomly at a given interval
var moveBugs = function () {
    bugs.forEach(function (bug) {
        bug.x = Math.random() * (canvas.width - bug.width);
        bug.y = Math.random() * (canvas.height - bug.height);
    });
};

gameSpeed = setInterval(moveBugs, 2000); // makes Bugs hop every second

// Draw everything
var render = function () {
    if (bgReady) {
        ctx.drawImage(bgImage, 0, 0);
    }
    
    bugs.forEach(function (bug) {
        ctx.drawImage(bugImage, bug.x, bug.y, bug.width, bug.height);
    });
};

// Game loop
var main = function () {
    render();
    requestAnimationFrame(main);
};

// Reset speed button
document.getElementById("resetSpeedBtn").addEventListener("click", function () {
    speedInterval = 1500;  // Reset to initial speed
    clearInterval(gameSpeed);
    gameSpeed = setInterval(moveBugs, speedInterval);
});

// Reset score button
document.getElementById("resetScoreBtn").addEventListener("click", function () {
    score = 0;
    document.getElementById("score-display").textContent = "Score: " + score;
    resetBugs(1);  // Reset to 1 bug
});

// Start the game
resetBugs(1);
document.getElementById("score-display").textContent = "Score: " + score;
main();