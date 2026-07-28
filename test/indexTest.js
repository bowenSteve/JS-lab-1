const { expect } = require("chai");
const fs = require("fs");
const path = require("path");

const filePath = path.resolve(__dirname, "..", "variables.js");

describe("variables.js", () => {
  it("should be present", () => {
    const errorHint =
      "Make sure you created a file called 'variables.js' in the lab directory!";
    expect(fs.existsSync(filePath), errorHint).to.be.true;
  });

  if (!fs.existsSync(filePath)) {
    return;
  }

  const source = fs.readFileSync(filePath, "utf8");

  let exported = {};
  let loadError = null;
  try {
    delete require.cache[filePath];
    exported = require(filePath);
  } catch (e) {
    loadError = e;
  }

  it("should load without throwing an error", () => {
    const errorHint = loadError
      ? `variables.js threw an error when loaded: ${loadError.message}`
      : "";
    expect(loadError, errorHint).to.be.null;
  });

  describe("Task 1: Three Ways to Declare", () => {
    it("declares favoriteFood with var, currentMood with let, and birthYear with const", () => {
      expect(source, "favoriteFood should be declared with var").to.match(
        /\bvar\s+favoriteFood\b/
      );
      expect(source, "currentMood should be declared with let").to.match(
        /\blet\s+currentMood\b/
      );
      expect(source, "birthYear should be declared with const").to.match(
        /\bconst\s+birthYear\b/
      );
    });

    it("assigns the correct types", () => {
      expect(exported.favoriteFood, "favoriteFood should be a string").to.be.a(
        "string"
      );
      expect(exported.currentMood, "currentMood should be a string").to.be.a(
        "string"
      );
      expect(exported.birthYear, "birthYear should be a number").to.be.a(
        "number"
      );
    });
  });

  describe("Task 2: Naming Practice (camelCase)", () => {
    it("declares firstName, lastName, and age", () => {
      expect(exported.firstName, "firstName should be a string").to.be.a(
        "string"
      );
      expect(exported.lastName, "lastName should be a string").to.be.a(
        "string"
      );
      expect(exported.age, "age should be a number").to.be.a("number");
    });

    it("builds a matching profileSentence", () => {
      const expected = `${exported.firstName} ${exported.lastName} is ${exported.age} years old.`;
      expect(
        exported.profileSentence,
        `profileSentence should read like "${expected}"`
      ).to.equal(expected);
    });
  });

  describe("Task 3: Data Types Roundup", () => {
    it("assigns each sample variable the right type", () => {
      expect(exported.sampleString).to.be.a("string");
      expect(exported.sampleNumber).to.be.a("number");
      expect(exported.sampleBoolean).to.be.a("boolean");
      expect(exported.sampleNull, "sampleNull should be null").to.equal(null);
      expect(
        exported.sampleUndefined,
        "sampleUndefined should be left undefined"
      ).to.be.undefined;
    });

    it("builds a `types` object using typeof on each sample variable", () => {
      expect(exported.types.sampleString).to.equal("string");
      expect(exported.types.sampleNumber).to.equal("number");
      expect(exported.types.sampleBoolean).to.equal("boolean");
      expect(
        exported.types.sampleNull,
        "typeof null is the famous JS quirk 'object', not 'null' — that's expected!"
      ).to.equal("object");
      expect(exported.types.sampleUndefined).to.equal("undefined");
    });
  });

  describe("Task 4: Template Literals", () => {
    it("builds fullName from firstName and lastName", () => {
      const expected = `${exported.firstName} ${exported.lastName}`;
      expect(exported.fullName).to.equal(expected);
    });
  });

  describe("Task 5: Reassignment & Shorthand Operators", () => {
    it("uses +=, -=, *=, and /= in the source", () => {
      expect(source, "use += somewhere on total").to.match(/total\s*\+=/);
      expect(source, "use -= somewhere on total").to.match(/total\s*-=/);
      expect(source, "use *= somewhere on total").to.match(/total\s*\*=/);
      expect(source, "use /= somewhere on total").to.match(/total\s*\/=/);
    });

    it("arrives at the correct finalTotal", () => {
      // 100 += 50 => 150, -= 20 => 130, *= 2 => 260, /= 4 => 65
      expect(exported.finalTotal).to.equal(65);
    });
  });

  describe("Task 6: Constants & Config Sentence", () => {
    it("declares appName, version, and maxUsers with const", () => {
      expect(source, "appName should be declared with const").to.match(
        /\bconst\s+appName\b/
      );
      expect(source, "version should be declared with const").to.match(
        /\bconst\s+version\b/
      );
      expect(source, "maxUsers should be declared with const").to.match(
        /\bconst\s+maxUsers\b/
      );
      expect(exported.maxUsers, "maxUsers should be a number").to.be.a(
        "number"
      );
    });

    it("builds a matching configSentence", () => {
      const expected = `${exported.appName} v${exported.version} supports up to ${exported.maxUsers} users.`;
      expect(
        exported.configSentence,
        `configSentence should read like "${expected}"`
      ).to.equal(expected);
    });
  });

  describe("Task 7: Mini Challenge — Profile Card", () => {
    it("builds a matching profileCard", () => {
      const expected = `Name: ${exported.name}\nAge: ${exported.personAge}\nCity: ${exported.city}\nOccupation: ${exported.occupation}`;
      expect(
        exported.profileCard,
        `profileCard should be formatted like:\n${expected}`
      ).to.equal(expected);
    });
  });

  describe("Task 8: Temperature Converter", () => {
    it("sets celsius to 30 and converts it correctly to fahrenheit", () => {
      expect(exported.celsius, "celsius should be 30").to.equal(30);
      expect(exported.fahrenheit, "fahrenheit should be 86").to.equal(86);
    });
  });
});
