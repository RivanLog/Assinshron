function countdown(n) {
  let current = n;

  const id = setInterval(() => {
    if (current > 0) {
      console.log(current);
      current--;
    } else {
      console.log("Старт!");
      clearInterval(id);
    }
  }, 1000);
}

// Пример вызова:
countdown(5);
