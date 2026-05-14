//let tasks = ["Belajar JavaScript", "Belajar ES6"];

//let newTasks = [...tasks, "Belajar React"];
//console.log("Original:", tasks); // Output: ["Belajar JavaScript", "Belajar ES6"]
//console.log("immutable:", newTasks); // Output: ["Belajar JavaScript", "Belajar ES6", "Belajar React"]

let state = {
    count : 0,
};

function increment() {
    state = {
        ...state,
        count: state.count + 1,

    };
    console.log(state);
}

increment(); // Output: { count: 1 }
increment(); // Output: { count: 2 }
increment(); // Output: { count: 3 }

