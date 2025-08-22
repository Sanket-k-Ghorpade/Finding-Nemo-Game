document.addEventListener("DOMContentLoaded", () => {
  const gameBoard = document.getElementById("gameBoard");
  const tiles = document.querySelectorAll(".tile");
  const statusDisplay = document.getElementById("status");
  const resetButton = document.getElementById("resetButton");
  const message = document.getElementById("message");

  const totalTiles = tiles.length;
  let nemoPosition;
  let attemptsRemaining = 5;
  let gameOver = false;

  function initializeGame() {
    // Reset state
    tiles.forEach((tile) => {
      // Remove classes from previous game, tile will revert to default style
      tile.classList.remove("wrong-guess", "nemo", "clicked");
    });
    attemptsRemaining = 5;
    gameOver = false;
    statusDisplay.textContent = `Attempts Remaining: ${attemptsRemaining}`;
    resetButton.classList.add("hidden");

    // Randomly place Nemo
    nemoPosition = Math.floor(Math.random() * totalTiles);
  }

  function handleTileClick(event) {
    if (gameOver) return;

    const clickedTile = event.target;
    const tileIndex = parseInt(clickedTile.dataset.index);

    if (clickedTile.classList.contains("clicked")) {
      return; // Ignore already clicked tiles
    }

    clickedTile.classList.add("clicked");

    // Correct Guess
    if (tileIndex === nemoPosition) {
      clickedTile.classList.add("nemo");
      statusDisplay.textContent = `Congratulations, You Won!`;
      message.textContent = `Attempts required to win: ${
        6 - attemptsRemaining
      }`;
      message.classList.remove("hidden");
      gameOver = true;
      resetButton.classList.remove("hidden");
    }
    // Wrong Guess
    else {
      attemptsRemaining--;
      statusDisplay.textContent = `Attempts Remaining: ${attemptsRemaining}`;
      clickedTile.classList.add("wrong-guess"); // Always show the 'X'

      if (attemptsRemaining <= 0) {
        // Find and show Nemo when the game is over
        tiles[nemoPosition].classList.add("nemo");
        statusDisplay.textContent = `Game Over! Nemo was at position ${
          nemoPosition + 1
        }.`;
        gameOver = true;
        resetButton.classList.remove("hidden");
      }
    }
  }

  tiles.forEach((tile) => {
    tile.addEventListener("click", handleTileClick);
  });

  resetButton.addEventListener("click", initializeGame);

  // Initialize the game when the page loads
  initializeGame();
});
