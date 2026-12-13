
// profile.js - my personal profile card

// Facts about me
const firstName = "Vazhiko";
const city = "Tbilisi";
const goal = "Become a Frontend Developer";

let age = 22;
let sessionsDone = 1;
let isLearningFrontend = true;

// Update a variable
sessionsDone = sessionsDone + 1;

// Print profile card
console.log(`
========== MY PROFILE ==========
Name: ${firstName}
Age: ${age}
City: ${city}
Goal: ${goal}
Sessions completed: ${sessionsDone}
Learning Frontend: ${isLearningFrontend}
================================
`);

// Check variable types
console.log("firstName:", typeof firstName);
console.log("age:", typeof age);
console.log("isLearningFrontend:", typeof isLearningFrontend);
