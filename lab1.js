// Importing readline for user input
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper function to get user input
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

/**
 * Question 1: Accept user's name and display it in a message
 */
async function question1() {
    console.log('\n*** Question 1 ***');
    const name = await askQuestion('Please enter your name: ');
    const statement = `Hello, ${name}! Welcome to the program.`;
    console.log(statement);
}

/**
 * Question 2: Calculate area of a rectangle from user input
 */
async function question2() {
    console.log('\n*** Question 2 ***');
    const length = parseFloat(await askQuestion('Enter the length: '));
    const width = parseFloat(await askQuestion('Enter the width: '));
    const area = length * width;
    console.log(`The area of the object is ${area} square units.`);
}

/**
 * Question 3: Function that calculates area of a rectangle with only positive integers
 */
function rectangleArea(length, width) {
    if (Number.isInteger(length) && Number.isInteger(width) && length > 0 && width > 0) {
        return length * width;
    } else {
        throw new Error('Length and width must be positive integers.');
    }
}

async function question3() {
    console.log('\n*** Question 3 ***');
    try {
        const rect1Area = rectangleArea(13, 17);
        const rect2Area = rectangleArea(25, 19);
        console.log(`Rectangle 1 area: ${rect1Area}`);
        console.log(`Rectangle 2 area: ${rect2Area}`);
    } catch (err) {
        console.log(err.message);
    }
}

/**
 * Question 4: Area of triangle and comparison
 */
function triangleArea(base, height) {
    return 0.5 * base * height;
}

async function question4() {
    console.log('\n*** Question 4 ***');
    const triangle1Area = triangleArea(5, 9);
    const triangle2Area = triangleArea(11, 15);

    console.log(`Triangle 1 area: ${triangle1Area}`);
    console.log(`Triangle 2 area: ${triangle2Area}`);

    if (triangle1Area > triangle2Area) {
        console.log('Triangle 1 covers more area.');
    } else if (triangle1Area < triangle2Area) {
        console.log('Triangle 2 covers more area.');
    } else {
        console.log('Both triangles cover the same area.');
    }
}

/**
 * Question 5: Percentage area of Circle 1 inside Circle 2
 */
function circleArea(radius) {
    return Math.PI * (radius ** 2);
}

async function question5() {
    console.log('\n*** Question 5 ***');
    const circle1Area = circleArea(8);
    const circle2Area = circleArea(13);
    const percentage = (circle1Area / circle2Area) * 100;

    console.log(`Circle 1 takes up ${percentage.toFixed(2)}% of Circle 2's area.`);
}

// Main function to run all questions
async function main() {
    console.log('Lab 1 - JavaScript Version\n');
    await question1();
    await question2();
    await question3();
    await question4();
    await question5();
    rl.close();
}

// Run the program
main();
