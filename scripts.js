const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
    console.log(num);
}


const word = "Code";

for (const char of word) {
    console.log(char);
}

const fruit = {
    name: "apple",
    color: "red",
    price: 0.99
};

for (const prop in fruit) {
    console.log(`${prop}: ${fruit[prop]}`);
}

const person = {
    name: "John",
    age: 30,
    address: {
        street: "123 Main St",
        city: "Anytown",
        state: "CA"
    }
};

for (const prop in person) {
    if (typeof person[prop] === "object" && person[prop] !== null) {
        for (const nestedProp in person[prop]) {
            console.log(`${nestedProp}: ${person[prop][nestedProp]}`);
        }
    } else {
        console.log(`${prop}: ${person[prop]}`);
    }
}

