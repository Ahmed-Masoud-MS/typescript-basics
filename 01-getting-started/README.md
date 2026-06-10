# Part 1: Getting started

## What is TypeScript?

TypeScript is JavaScript with types added on top.

* You write TypeScript in `.ts` files.
* A compiler (`tsc`) checks your types and turns the code into plain JavaScript.
* At runtime there is no TypeScript left. The types exist only to catch mistakes while you write.

Think of it as a spell checker for code: JavaScript happily lets you call `toUpperCase()` on a number and explodes later when the program runs. TypeScript underlines it in red before you even save.

## Run your first program

Option 1, nothing to install: open the [TypeScript Playground](https://www.typescriptlang.org/play), paste the code from [hello.ts](hello.ts), press **Run**.

Option 2, on your machine:

```bash
npm install -g tsx     # a tool that runs .ts files directly
tsx hello.ts
```

## The one idea to take from part 1

A type annotation is a promise the compiler enforces:

```ts
let message: string = 'Hello TypeScript';
message = 42;   // Error: Type 'number' is not assignable to type 'string'
```

That error appears in your editor immediately, not when a client runs the app. That is the whole value of TypeScript in one line.

Now open [hello.ts](hello.ts), read the comments, run it, then try to break it on purpose and watch the compiler catch you.

Next up, part 2: variables and basic types.
