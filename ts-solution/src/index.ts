import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let attempts = 0;
let userName = "";

function askName() {
  rl.question("Enter your name: ", (name) => {
    userName = name.trim() || "User";
    askNumber();
  });
}

function askNumber() {
  rl.question("Enter a number between 10 and 200: ", (input) => {
    const N = Number(input);

    if (isNaN(N) || N < 10 || N > 200 || !Number.isInteger(N)) {
      attempts++;
      if (attempts >= 3) {
        console.log("Too many invalid attempts. Exiting.");
        rl.close();
      } else {
        console.log("Invalid input. Try again.");
        askNumber();
      }
      return;
    }

    let answer = "";
    let countPrimes = 0;
    let sumEven = 0;
    let sumDivBy7 = 0;
    let maxOdd = 0;

    for (let i = 1; i <= N; i++) {
      if (i % 3 === 0 && i % 5 === 0) {
        answer += "FizzBuzz ";
      } else if (i % 3 === 0) {
        answer += "Fizz ";
      } else if (i % 5 === 0) {
        answer += "Buzz ";
      } else if (isPrime(i)) {
        answer += `[${i}] `;
        countPrimes++;
      } else {
        answer += `${i} `;
      }

      if (i % 2 === 0) sumEven += i;
      if (i % 7 === 0) sumDivBy7 += i;
      if (i % 2 !== 0 && i > maxOdd) maxOdd = i;
    }

    console.log(answer.trim());
    console.log(`CountPrimes = ${countPrimes}`);
    console.log(`SumEven = ${sumEven}`);
    console.log(`MaxOdd = ${maxOdd}`);
    console.log(`SumDivBy7 = ${sumDivBy7}`);
    console.log(
      `Well done, ${userName}! You combined loops and conditionals successfully.`
    );

    rl.close();
  });
}

function isPrime(n: number): boolean {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

askName();
