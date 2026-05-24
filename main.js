// 1)
console.log("1");
setTimeout(() => console.log("2"), 100);
setTimeout(() => console.log("3"), 0);
Promise.resolve().then(() => console.log("4"));
console.log("5");

// 2)
console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve().then(() => {
  console.log("3");

  setTimeout(() => console.log("4"), 0);
});

console.log("5");


// 3)
function sleep(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

async function test() {
  console.log("start");

  await sleep(1000);

  console.log("1 second later");
}

test();



// 4)
function randomUntilMatch(target) {
  let interval = setInterval(() => {
    let randomNum = Math.floor(Math.random() * 20) + 1;

    console.log(randomNum);

    if (randomNum === target) {
      console.log("matched:", target);

      clearInterval(interval);
    }
  }, 1000);
}

randomUntilMatch(7);



// 5)
function countDown(num, ms) {
  let interval = setInterval(() => {
    console.log(num);

    if (num === 0) {
      clearInterval(interval);
    }

    num--;
  }, ms);
}

countDown(5, 1000);