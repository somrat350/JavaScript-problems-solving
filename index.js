// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

function reverseString(str) {
  return str.split("").reverse().join("");
}
// console.log(reverseString("hello"));

// ----------------------------------------------------------------------------

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function countVowels(str) {
  let count = 0;
  const vowels = "aeiou";
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
// console.log(countVowels("Hello"));

// ---------------------------------------------------------------------------

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}
// console.log(isPalindrome("madam"));

// --------------------------------------------------------------------------

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

function maxNumber(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (max < num) {
      max = num;
    }
  }
  return max;
}
// console.log(maxNumber([1, 2, 3, 4, 5]));

// -------------------------------------------------------------------------

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

function removeDuplicates(arr) {
  const unique = [];
  for (let num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }
  return unique;
}
// console.log(removeDuplicates([1, 2, 3, 4, 5, 1, 2, 3, 4, 5]));

// -------------------------------------------------------------------------

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
// console.log(sumArray([1, 2, 3, 4, 5]));

// -------------------------------------------------------------------------

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

function findEvenNumbers(arr) {
  const even = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      even.push(num);
    }
  }
  return even;
}
// console.log(findEvenNumbers([1, 2, 3, 4, 5]));

// -------------------------------------------------------------------------

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

function capitalizeLetter(str) {
  const words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}
// console.log(capitalizeLetter("hello world"));

// -------------------------------------------------------------------------

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
// console.log(factorial(5));

// -------------------------------------------------------------------------

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

//  For multiples of 3, print "Ping". For multiples of 5, print "Pong". For multiples of both 3 and 5, print "PingPong". If the number is not a multiple of 3 or 5, print the number itself

function pingPong() {
  for (let i = 1; i <= 20; i++) {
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
}
// pingPong()