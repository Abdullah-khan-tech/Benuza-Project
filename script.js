let count = 0;
    let target = 100;
    let speed = 30; // milliseconds

    let counter = setInterval(() => {
      if (count < target) {
        count++;
        document.getElementById("count").innerText = count;
      } else {
        clearInterval(counter);
      }
    }, speed);