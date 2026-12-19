const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;
app.use(express.json());
// Q1
// The Event Loop manages asynchronous callbacks in Node.js.
// It allows Node.js to perform non-blocking operations.

// Q2
// Libuv is a library that provides the Event Loop,
// asynchronous I/O operations, and Thread Pool.

// Q3
// Node.js handles asynchronous operations using Libuv,
// the Event Loop, and callbacks or Promises.
// This allows other code to execute while waiting
// for an operation to finish.

// Q4
// Call Stack: Executes JavaScript functions.
// Event Queue: Holds callbacks waiting for execution.
// Event Loop: Coordinates the execution of callbacks.

// Q5
// The Thread Pool is a group of background threads
// used by Libuv to handle certain operations.
// Its default size is 4 threads.

// Q6
// Blocking operations stop the main thread until
// the operation finishes.
// Non-blocking operations allow the program to
// continue executing while waiting.

// PART 2

function readUsers() {
    const data = fs.readFileSync("users.json", "utf8");
    return JSON.parse(data);
}
function writeUsers(users) {
    fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
    );
}
// Q1 
app.post("/user", (req, res) => {
    const users = readUsers();
    const { id, name, age, email } = req.body;
    if (id === undefined || !name || age === undefined || !email) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }
    users.push({ id, name, age, email });
    writeUsers(users);
    res.status(201).json({
        message: "User added successfully"
    });
});

// Q2 
app.patch("/user/:id", (req, res) => {
    const users = readUsers();
    const user = users.find(
        user => user.id == req.params.id
    );
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    Object.assign(user, req.body);
    writeUsers(users);
    res.json({
        message: "User updated successfully",
        user
    });
});
// Q3 
app.delete("/user/:id", (req, res) => {
    const users = readUsers();
    const updatedUsers = users.filter(
        user => user.id != req.params.id
    );
    if (users.length === updatedUsers.length) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    writeUsers(updatedUsers);
    res.json({
        message: "User deleted successfully"
    });
});
// Q4 
app.get("/user/getByNameAssignment3", (req, res) => {
    const users = readUsers();
    const name = req.query.name;
    const result = users.filter(
        user => user.name.toLowerCase() ===
        String(name).toLowerCase()
    );
    res.json(result);
});
// Q5 
app.get("/user", (req, res) => {
    const users = readUsers();
    res.json(users);
});
// Q6 
app.get("/user/filter", (req, res) => {
    const users = readUsers();
    const minAge = Number(req.query.minAge);
    const result = users.filter(
        user => user.age >= minAge
    );
    res.json(result);
});
// Q7 
app.get("/user/:id", (req, res) => {
    const users = readUsers();
    const user = users.find(
        user => user.id == req.params.id
    );
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    res.json(user);
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});