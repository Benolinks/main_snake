window.onload = function () {
  var snake = document.getElementById("snake");
  var score = document.getElementById("score");
  var food = document.getElementById("food");
  var border = document.getElementById("border");
  var boarda = document.getElementById("boarda");
  var btn = document.getElementById("btn");
  var btn = document.getElementById("btn");
  var reset = document.getElementById("reset");

  var head;
  var newHead;
  var value = 0;

  // positioning
  var topposition = 150;
  var leftposition = 150;
  var steps = 3;
  var direction = "";
  var positions = [{ x: leftposition, y: topposition }];

  // random food position
  var foodpositiontop = Math.floor(Math.random() * (380 - 4)) + 4;
  var foodpositionleft = Math.floor(Math.random() * (480 - 3)) + 3;
  food.style.top = foodpositiontop + "px";
  food.style.left = foodpositionleft + "px";

  // movement using arrow keys
  document.addEventListener("keydown", (event) => {
    var head = positions[0];
    var newHead = { x: leftposition, y: topposition };

    if (event.key === "ArrowUp") {
      direction = "up";
      topposition -= steps;
      snake.style.top = topposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(-90deg)";
    } else if (event.key === "ArrowDown") {
      direction = "down";
      topposition += steps;
      snake.style.top = topposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(90deg)";
    } else if (event.key === "ArrowLeft") {
      direction = "left";
      leftposition -= steps;
      snake.style.left = leftposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(180deg)";
    } else if (event.key === "ArrowRight") {
      direction = "right";
      leftposition += steps;
      snake.style.left = leftposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(0deg)";
    }

    //   update snake head and tail position
    positions.unshift({ x: leftposition, y: topposition });
    if (positions.length > document.querySelectorAll(".segment").length + 1)
      positions.pop();
  });

  // logic for continuous movement
  setInterval(() => {
    if (!direction) return;

    // move head
    if (direction === "up") topposition -= steps;
    else if (direction === "down") topposition += steps;
    else if (direction === "left") leftposition -= steps;
    else if (direction === "right") leftposition += steps;

    snake.style.top = topposition + "px";
    snake.style.left = leftposition + "px";

    // update head position
    positions.unshift({ x: leftposition, y: topposition });
    if (positions.length > document.querySelectorAll(".segment").length + 1) {
      positions.pop();

      console.log(positions[0]);
    }

    // update all segment positions
    const segments = document.querySelectorAll(".segment");
    segments.forEach((seg, i) => {
      if (positions[i + 1]) {
        seg.style.left = positions[i + 1].x + "px";
        seg.style.top = positions[i + 1].y + "px";
      }
    });
  }, 100);

  //   correct collision check
  function isTouching(a, b) {
    var A = a.getBoundingClientRect();
    var B = b.getBoundingClientRect();
    return !(
      A.bottom < B.top ||
      A.top > B.bottom ||
      A.right < B.left ||
      A.left > B.right
    );
  }

  // food collision + add new segment at tail
  setInterval(() => {
    if (isTouching(snake, food)) {
      score.innerText = "Score: " + (value += 1);

      //   get accurate tail position (last known segment or snake head)
      let tailPos;
      const segments = document.querySelectorAll(".segment");
      if (segments.length > 0) {
        const lastSeg = segments[segments.length - 1];
        tailPos = {
          x: parseInt(lastSeg.style.left),
          y: parseInt(lastSeg.style.top),
        };
      } else {
        // if no segment yet, use snake head’s current position
        tailPos = { x: leftposition, y: topposition };
      }

      //   create new segment at *exact* tail position
      const segment = document.createElement("div");
      segment.classList.add("segment");
      segment.style.position = "absolute";
      segment.style.width = "15px";
      segment.style.height = "15px";
      segment.style.backgroundColor = "rgba(212, 26, 26, 0.783)";
      segment.style.left = tailPos.x + "px";
      segment.style.top = tailPos.y + "px";

      border.appendChild(segment);

      //   add this exact tail position to positions array
      positions.push({ x: tailPos.x, y: tailPos.y });

      //   reposition food randomly
      var foodpositiontop = Math.floor(Math.random() * (380 - 4)) + 4;
      var foodpositionleft = Math.floor(Math.random() * (480 - 3)) + 3;
      food.style.top = foodpositiontop + "px";
      food.style.left = foodpositionleft + "px";
    }
  }, 100);

  // pause nd play

  btn.addEventListener("click", () => {
    alert("Press Ok to Continue");
  });

  // reset function
  reset.addEventListener("click", () => {
    window.location.reload();
  });

  // boundary collision - reset game

  setInterval(() => {
    if (
      topposition < 4 ||
      topposition > 380 ||
      leftposition < 3 ||
      leftposition > 480
    ) {
      alert("Game Over! \n  Your final score is: " + value);
      window.location.reload();
      // reset all positions and score to initials
      topposition = 150;
      leftposition = 150;
      snake.style.top = topposition + "px";
      snake.style.left = leftposition + "px";
      direction = "";
      positions = [{ x: leftposition, y: topposition }];
      value = 0;
      score.innerText = "Score: " + value;
    }
  }, 100);
};
