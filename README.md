# TypeScript Basics

A beginner learning curve for TypeScript. Small numbered lessons, each one a folder with a short read and runnable, heavily commented code. Read in order, run everything, change things and guess the output.

## How to run the code

The zero-install way: paste any `.ts` file into the [TypeScript Playground](https://www.typescriptlang.org/play) and press Run.

The local way:

```bash
npm install -g tsx        # one time
tsx "01-getting-started/hello.ts"
```

## The plan

Lessons are added step by step. Part 1 is ready; the rest follow the same style.

| # | Lesson | What you learn | Status |
|---|--------|----------------|--------|
| 1 | [Getting started](01-getting-started) | What TypeScript is, why types help, your first program | ✅ Ready |
| 2 | Variables and basic types | `string`, `number`, `boolean`, arrays, `any` vs `unknown` | Planned |
| 3 | Functions | Parameter types, return types, optional and default parameters, arrow functions | Planned |
| 4 | Objects and type aliases | Describing object shapes, `type`, optional properties | Planned |
| 5 | Arrays and tuples | Typed arrays, readonly, tuples for fixed shapes | Planned |
| 6 | Union types and narrowing | `string \| number`, literal types, how the compiler narrows | Planned |
| 7 | Interfaces | Contracts for objects and classes, extending interfaces | Planned |
| 8 | Classes | Constructors, access modifiers, inheritance | Planned |
| 9 | Generics, the basics | Reusable typed functions and types like `Array<T>` | Planned |
| 10 | Enums and literal unions | Fixed sets of values and when to prefer which | Planned |
| 11 | The compiler and tsconfig | What `tsc` does, strict mode, the settings that matter | Planned |
| 12 | Mini project | A small typed program that uses everything above | Planned |

## Why TypeScript

TypeScript is JavaScript plus types. The types disappear when the code runs; their whole job is to catch your mistakes while you write, not at 2 AM in production. If you know a little JavaScript you can start immediately.

Good companions while you learn:

* [TypeScript Playground](https://www.typescriptlang.org/play) to run code in the browser
* [The official handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

Wish you the best of luck :)
