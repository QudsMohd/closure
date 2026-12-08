// Task 9: shoppingList (Hard)
// Keep a list that only your functions can change.
//
// - makeList() returns an object with add(item), count() and getAll().
// - The array is a variable inside makeList.
// - getAll() returns a copy of the array. Use slice().
// - Add "Milk" and "Bread". Log count().
// - Take a copy with getAll(), push "Eggs" into the copy, then log count() again and log getAll().
//
// Expected result:
// 2
// 2
// ["Milk", "Bread"]

// your code
function makeList() {
    let array= [];
    return {
        add: (item) => array.push(item), 
        count: () => array.length, 
        getAll: () => array.slice()

    }
}

const m =makeList();
m.add("Milk");
m.add("Bread");

console.log(m.count());

const mCopy =m.getAll();
mCopy.push("eggs");

console.log(m.count());
console.log(m.getAll());



