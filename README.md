# Simple MVC Web App No Frameworks, Just Brains 🧠

> Sometimes you’ve got to strip away the frameworks to remember what *software engineering* really is.

---

### 💡 The Idea

Everyone builds apps with Express, Flask, or Django…
but few actually *know* what happens underneath those shiny abstractions.

So I decided to go bare-bones
no Express, no libraries, no routers, no middleware.

Just me, **Node’s `http` module**, and **TypeScript**.
And with that, I built a tiny but complete **MVC web app** from scratch.

---

### 🧱 What It Does

A small web app that:

* Shows a list of tasks
* Lets you add a new task
* Lets you delete tasks
* Stores everything in memory (no database)
* Follows the pure **Model–View–Controller** design pattern

All handled manually:

* Manual routing
* Manual request parsing
* Manual rendering
* Manual redirects

(…yeah, it’s a bit old school, but you learn a lot.)

---

### 🧩 The Architecture

```
simple-mvc-app/
├── models/        → Data & domain logic (TaskModel)
├── views/         → HTML templates rendered with placeholders
├── controllers/   → Request handlers, bridge between model & view
├── routes/        → Manual router using Node's http module
└── server.ts      → Entry point
```

Each piece has its own job.
No imports from “magic” frameworks.
Just pure **Separation of Concerns**.

---

### ⚙️ Run It Yourself

```bash
git clone https://github.com/munneb10/simple-mvc-app
cd simple-mvc-app
npm install
npm run dev
```

Now open 👉 [http://localhost:3000/tasks](http://localhost:3000/tasks)

You’ll see your mini task manager:

* Add a task
* Delete it
* Smile because it works 😎

---

### 🧠 Concepts Covered

| Concept                            | Why It Matters                                     |
| ---------------------------------- | -------------------------------------------------- |
| **MVC Pattern**                    | Foundation of almost every web framework           |
| **Separation of Concerns**         | Keeps code organized, maintainable, testable       |
| **Routing Lifecycle**              | How requests flow through an app                   |
| **Software Architecture Thinking** | Seeing the “big picture,” not just syntax          |
| **Framework Internals**            | Understand what Express/Django actually do for you |

---

### 🪄 What I Learned

Building this was like taking apart a watch
you suddenly realize how all those little gears (routing, rendering, state) fit together.

It’s simple, but it makes you a *better engineer*.
You stop saying “I use frameworks” and start saying “I understand frameworks.”

---

### 🎨 Why I Love These Kinds of Projects

Because they remind me that real software engineering is not about trendy stacks
it’s about **design**, **clarity**, and **intent**.
If it’s small but elegant, it’s worth building.

---

### 🧑‍💻 Made by

**Muhammad Muneeb Arif**
[linkedin.com/in/muneeb-arif-555981173](https://www.linkedin.com/in/muneeb-arif-555981173/)

---