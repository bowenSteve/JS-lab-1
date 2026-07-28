# JavaScript Variables Lab

## Learning Goals

- Declare variables using `var`, `let`, and `const`
- Use proper camelCase naming conventions
- Identify JavaScript's basic data types with `typeof`
- Build strings with template literals
- Reassign variables using shorthand operators
- Recognize the difference between mutable (`let`) and constant (`const`) values

## Introduction

In this lab you'll practice declaring, naming, and using variables in
JavaScript by editing a single file: `variables.js`. Each task below explains
a concept and tells you exactly what to write. Once you've filled in a task,
save the file and run the tests to see what you got right — and what still
needs work.

Unlike a browser-rendered HTML page, there's nothing to look at here. Instead,
your feedback loop is the test suite: it checks the values your variables end
up holding.

## Getting Started

1. Run `npm install` to install the testing dependencies.
2. Open `variables.js` in VS Code. You'll see eight tasks, each with `TODO`
   comments telling you what to fill in.
3. As you complete each task, run `npm test` to check your work. Tests are
   grouped by task, so you can see exactly which ones are passing.
4. Don't edit anything below the `module.exports` line — that's how the
   tests can see your variables.

## Task 1: Three Ways to Declare

JavaScript gives you three keywords for declaring a variable: `var`, `let`,
and `const`. They behave differently (you'll explore that more later), but
for now, practice using all three:

- Declare `favoriteFood` with `var` and assign it a string.
- Declare `currentMood` with `let` and assign it a string.
- Declare `birthYear` with `const` and assign it a number.

`const` variables must be assigned a value the moment you declare them —
you can't declare one and fill it in later.

## Task 2: Naming Practice (camelCase)

JavaScript variable names conventionally use **camelCase**: the first word
lowercase, every following word capitalized, no underscores
(`firstName`, not `first_name` or `FirstName`).

- Declare `firstName`, `lastName`, and `age`.
- Build a `profileSentence` string that reads exactly like:

  ```
  John Doe is 25 years old.
  ```

  (using your own values for `firstName`, `lastName`, and `age`).

## Task 3: Data Types Roundup

JavaScript has a handful of basic data types you'll use constantly: string,
number, boolean, `null`, and `undefined`. The `typeof` operator tells you
what type a value is.

- Assign `sampleString` a string, `sampleNumber` a number, `sampleBoolean` a
  boolean, and `sampleNull` the value `null`.
- Leave `sampleUndefined` alone — an unassigned variable is `undefined` by
  default, which is exactly the point.
- Build a `types` object where each key matches a variable name above, and
  each value is the result of `typeof` on that variable, e.g.:

  ```javascript
  const types = {
    sampleString: typeof sampleString,
    // ...and so on for the rest
  };
  ```

**Heads up:** `typeof null` famously returns `"object"`, not `"null"`. This
is a long-standing quirk in JavaScript — not a mistake in your code. Your
test for `sampleNull`'s type should reflect that.

## Task 4: Template Literals

Template literals (backticks and `${}`) are the modern way to build strings
out of variables, replacing the older `+` concatenation style.

- Using the `firstName` and `lastName` from Task 2, build `fullName` with a
  template literal: `` `${firstName} ${lastName}` ``.

## Task 5: Reassignment & Shorthand Operators

Variables declared with `let` can be reassigned. Shorthand operators
(`+=`, `-=`, `*=`, `/=`) combine an operation and a reassignment in one step.

Starting from `let total = 100;`, apply each of these one at a time, in
order:

1. `total += 50;`
2. `total -= 20;`
3. `total *= 2;`
4. `total /= 4;`

Store the result after all four steps in `finalTotal`.

## Task 6: Constants & Config Sentence

`const` is the right choice for values that shouldn't change — configuration
settings are a classic example.

- Declare `appName`, `version`, and `maxUsers` with `const`.
- Build a `configSentence` string that reads exactly like:

  ```
  MyApp v1.0 supports up to 100 users.
  ```

  (using your own values for `appName`, `version`, and `maxUsers`).

## Task 7: Mini Challenge — Profile Card

Time to combine what you've learned. Declare `name`, `personAge`, `city`,
and `occupation`, then build a multi-line `profileCard` string using a
template literal, formatted exactly like:

```
Name: Jane Smith
Age: 28
City: Nairobi
Occupation: Software Engineer
```

(Tip: template literals preserve line breaks — you can write the string
across multiple lines directly inside the backticks.)

## Task 8: Temperature Converter

- Declare `celsius` and set it to `30`.
- Convert it to Fahrenheit using the formula `F = C * 9/5 + 32`, and store
  the result in `fahrenheit`.

## Running the Tests

Once you've filled in all eight tasks, run:

```
npm test
```

Read the output carefully — each failing test tells you which task and
which expectation didn't match, so you can go back and fix just that part.
Keep iterating until everything passes.

## Conclusion

You've now practiced the full lifecycle of a JavaScript variable: declaring
it with the right keyword, naming it well, understanding its type, building
strings out of it, and reassigning it safely. These fundamentals show up in
every piece of JavaScript you'll write from here on out.
