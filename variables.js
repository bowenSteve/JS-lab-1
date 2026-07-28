// ============================================================
// JavaScript Variables Lab
// Follow the README.md instructions for each task below.
// Fill in the TODOs, save the file, then run `npm test`.
// ============================================================

// ---------------------------------------------------------
// Task 1: Three Ways to Declare
// ---------------------------------------------------------
// TODO: declare `favoriteFood` using var and assign it a string
var favoriteFood;

// TODO: declare `currentMood` using let and assign it a string
let currentMood;

// TODO: declare `birthYear` using const and assign it a number
const birthYear = undefined;

// ---------------------------------------------------------
// Task 2: Naming Practice (camelCase)
// ---------------------------------------------------------
// TODO: declare firstName, lastName, and age using camelCase names
let firstName;
let lastName;
let age;

// TODO: build a sentence exactly in this shape (mind the punctuation):
// "John Doe is 25 years old."
let profileSentence;

// ---------------------------------------------------------
// Task 3: Data Types Roundup
// ---------------------------------------------------------
// TODO: assign a value of each type described below
let sampleString; // assign a string
let sampleNumber; // assign a number
let sampleBoolean; // assign a boolean
let sampleNull; // assign null
let sampleUndefined; // leave this one alone — it should stay undefined!

// TODO: build an object mapping each variable name to its typeof result
// e.g. { sampleString: typeof sampleString, ... }
const types = {};

// ---------------------------------------------------------
// Task 4: Template Literals
// ---------------------------------------------------------
// TODO: using firstName and lastName from Task 2, build `fullName`
// with a template literal (backticks + ${}), e.g. `${firstName} ${lastName}`
let fullName;

// ---------------------------------------------------------
// Task 5: Reassignment & Shorthand Operators
// ---------------------------------------------------------
// Start at 100, then apply each shorthand operator one at a time:
let total = 100;
// TODO: total += 50;
// TODO: total -= 20;
// TODO: total *= 2;
// TODO: total /= 4;
// After all four operations, store the result here:
let finalTotal;

// ---------------------------------------------------------
// Task 6: Constants & Config Sentence
// ---------------------------------------------------------
// TODO: declare three const variables for app settings
const appName = undefined;
const version = undefined;
const maxUsers = undefined;

// TODO: build a sentence exactly in this shape:
// "MyApp v1.0 supports up to 100 users."
let configSentence;

// ---------------------------------------------------------
// Task 7: Mini Challenge — Profile Card
// ---------------------------------------------------------
// TODO: declare variables for a person's name, age, city, and occupation
let name;
let personAge;
let city;
let occupation;

// TODO: build a multi-line profile card using a template literal, exactly:
// Name: Jane Smith
// Age: 28
// City: Nairobi
// Occupation: Software Engineer
let profileCard;

// ---------------------------------------------------------
// Task 8: Temperature Converter
// ---------------------------------------------------------
// TODO: declare celsius and set it to 30
let celsius;

// TODO: convert celsius to fahrenheit using: F = C * 9/5 + 32
let fahrenheit;

// ============================================================
// Do not edit below this line — this is how the tests check your work.
// ============================================================
module.exports = {
  favoriteFood,
  currentMood,
  birthYear,
  firstName,
  lastName,
  age,
  profileSentence,
  sampleString,
  sampleNumber,
  sampleBoolean,
  sampleNull,
  sampleUndefined,
  types,
  fullName,
  total,
  finalTotal,
  appName,
  version,
  maxUsers,
  configSentence,
  name,
  personAge,
  city,
  occupation,
  profileCard,
  celsius,
  fahrenheit,
};
