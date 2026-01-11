const reverseString = (str) => {
  return str.split("").reverse().join("");
};

reverseString("mk");

console.log(reverseString("Muslim"));

const countVowels = (str) => {
  const vowels = "aeiou";
  let total = 0;

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      total++;
    }
  }
  return total;
};

console.log(countVowels("programming hero"));

const isPalindrome = (str) => {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  return cleaned === cleaned.split("").reverse().join("");
};
console.log(isPalindrome("hello"));

const findLargestNumber = (numbers) => {
  return Math.max(...numbers);
};

console.log(findLargestNumber([10, 9, 3, 4, 5]));

const removeDuplicates = (arr) => {
  return [...new Set(arr)];
};

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

const sumArray = (numbers) => {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }

  return total;
};

console.log(sumArray([1, 2, 3, 4]));

const getEvenNumbers = (arr) => {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }

  return result;
};

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));

const pingPong = (number) => {
  for (let i = 1; i <= number; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};

pingPong(20);
