# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

When a server is “listening”, it's waiting for incoming requests from a specific port. The `host` is the machine running the server. The `port` is a number identifying which specific application on that host should receive the incoming request. `Localhost` is a hostname that always refers to your own computer, and resolves to the `IP address`, `127.0.0.1`.

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

`Req` and `res` are the two **arguments** passed in the **callback function** `http.createServer()` for every incoming request. The `req` **(IncomingMessage)** object contains everything about the incoming request, such as `req.method` which returns the `HTTP method` (GET, POST, etc). The `res` **(ServerResponse)** object is used to send a response back to the client, and uses methods like `res.end(body)` to send the response body and close the connection.

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

Routing in the context of a server is the process of sending different responses based on the requested endpoint. Using `node:http`, routing is implemented by inspecting `req.url` and `req.method` and branching with `if/else` to handle each endpoint differently. It is important to use `return` after calling `res.end()` so that no other code in the callback runs after the response has been sent.
