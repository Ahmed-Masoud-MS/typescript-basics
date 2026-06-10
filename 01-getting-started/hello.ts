// Part 1: Getting started
// Your first TypeScript program. Run it, then break it on purpose.

// A plain variable with a type annotation: name is a string, forever.
let myName: string = 'Ahmed';

// TypeScript can also INFER the type from the value.
// Hover over `year` in your editor: it already knows it is a number.
let year = 2026;

// Try uncommenting the next line. The compiler refuses before the code runs:
// year = 'two thousand';   // Error: Type 'string' is not assignable to type 'number'

// Functions declare what goes in and what comes out.
// (name: string) means callers MUST pass a string.
// : string after the parentheses means this function returns a string.
function greet(name: string): string {
  return `Hello, ${name}! Welcome to TypeScript.`;
}

console.log(greet(myName));
console.log(`The year is ${year}`);

// Try uncommenting this one too:
// greet(123);   // Error: Argument of type 'number' is not assignable to parameter of type 'string'

// The takeaway: every red underline here is a bug that JavaScript
// would have let you ship. TypeScript catches it while you type.

/*
Output
Hello, Ahmed! Welcome to TypeScript.
The year is 2026
*/
