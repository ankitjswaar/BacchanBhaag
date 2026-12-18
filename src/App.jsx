import { useEffect, useRef } from "react";

import playerImg from "./assets/amitabh.png";
import fireImg from "./assets/fire.png";

import jumpSound from "./assets/jump.mp3";
import gameOverSound from "./assets/gameover.mp3";

function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const jumpAudio = new Audio(jumpSound);
    const gameOverAudio = new Audio(gameOverSound);

    // LOAD IMAGES
    const playerImage = new Image();
    playerImage.src = playerImg;

    const fireImage = new Image();
    fireImage.src = fireImg;

    // PLAYER
    const player = {
      x: 50,
      y: 220,
      width: 80,
      height: 100,
      velocityY: 0,
      jumping: false,
    };

    // FIRE
    const fire = {
      x: 900,
      y: 260,
      width: 60,
      height: 60,
    };

    let gravity = 1;
    let score = 0;
    let gameOver = false;

    // JUMP
    window.addEventListener("keydown", (e) => {
if (e.code === "Space" && !player.jumping) {
  player.velocityY = -24;
  player.jumping = true;

  jumpAudio.currentTime = 0;
  jumpAudio.play();
}
      
    });

    function updatePlayer() {
      player.velocityY += gravity;
      player.y += player.velocityY;

      // GROUND
      if (player.y >= 220) {
        player.y = 220;
        player.velocityY = 0;
        player.jumping = false;
      }
    }

    function updateFire() {
      fire.x -= 4;

      // RESET FIRE
      if (fire.x < -60) {
        fire.x = 900;
        score++;
      }
    }

    // COLLISION
    function checkCollision() {
  if (
    player.x + 20 < fire.x + fire.width &&
    player.x + player.width - 20 > fire.x &&
    player.y + 20 < fire.y + fire.height &&
    player.y + player.height - 20 > fire.y
  ) {
    gameOver = true;

    gameOverAudio.currentTime = 0;
    gameOverAudio.play();
  }
}

    function drawGround() {
      ctx.fillStyle = "white";

      ctx.fillRect(0, 320, canvas.width, 5);
    }

    function drawScore() {
      ctx.fillStyle = "white";
      ctx.font = "30px Arial";

      ctx.fillText(`Score: ${score}`, 700, 40);
    }

    function drawGameOver() {
      ctx.fillStyle = "red";
      ctx.font = "50px Arial";

      ctx.fillText("GAME OVER 💀", 230, 180);

      ctx.font = "25px Arial";

      ctx.fillStyle = "white";

      ctx.fillText(
        "Refresh page to restart",
        280,
        230
      );
    }

    function gameLoop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // SKY
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawGround();

      updatePlayer();
      updateFire();

      // DRAW PLAYER IMAGE
      ctx.drawImage(
        playerImage,
        player.x,
        player.y,
        player.width,
        player.height
      );

      // DRAW FIRE IMAGE
      ctx.drawImage(
        fireImage,
        fire.x,
        fire.y,
        fire.width,
        fire.height
      );

      drawScore();

      checkCollision();

      if (gameOver) {
        drawGameOver();
        return;
      }

      requestAnimationFrame(gameLoop);
    }

    gameLoop();
  }, []);

  return (
    <div
      style={{
        background: "black",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <canvas
        ref={canvasRef}
        width={900}
        height={400}
        style={{
          border: "4px solid white",
          background: "#111",
        }}
      />
    </div>
  );
}

export default App;