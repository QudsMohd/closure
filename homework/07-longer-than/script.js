// Task 7: longerThan (Medium)
// Write a function that creates a filter callback.
//
// - longerThan(length) returns a function that takes a word and returns true when the word has more letters than length.
// - Use it with filter. Log the words longer than 3 letters, then longer than 5 letters.
//
// Expected result:
// ["table", "window", "keyboard"]
// ["window", "keyboard"]

const words = ["pen", "table", "cup", "window", "keyboard"];

// your code
function longerThan(length) {
    return (word) => {
        return word.length > length;
    };
}

const more3 = words.filter(longerThan(3));
const more5 = words.filter(longerThan(5));

console.log(more3);
console.log(more5);