# ALAB 318.2.1 - Building an Express Application

---

## Table of Contents

- [Introduction](#introduction)
- [Objectives](#objectives)
- [Submission](#submission)
- [Part 1: Routes, Templates, and Views](#part-1-routes-templates-and-views)
- [Part 2: Middleware](#part-2-middleware)
- [Part 3: Exploring Response Options](#part-3-exploring-response-options)
- [Part 4: Open Exploration](#part-4-open-exploration)
- [Part 5: Completion](#part-5-completion)

---

## Introduction

Now that you have foundational knowledge of Express tools and techniques, it is time to construct an application according to given requirements.

You are encouraged to use material developed during the lesson as a springboard, but you should make significant contributions of your own. This lab is intended to give you time to practice what you learned while also researching and implementing new concepts.

> **Note:** Appearance is secondary in this assignment. Do not worry about CSS or design unless you have adequate time. Functionality comes first.

---

## Objectives

- Create an Express application
- Implement an Express template engine
- Implement routes with route parameters
- Render template views
- Implement Express middleware
- Serve static files
- Send files for download

---

## Submission

Submit your completed lab using the **Start Assignment** button on the assignment page in Canvas.

Your submission should include:
- A link to the GitHub repository for your project

---

## Part 1: Routes, Templates, and Views

**View Engine:**

Create a view engine that allows you to customize at least three portions of your views. Alternatively, use one of the following fully-featured view engines:

| Engine | Notes |
|--------|-------|
| **Pug** | Indentation-based syntax, minimal boilerplate |
| **Mustache** | Logic-less templates, very readable |
| **EJS** | Embedded JavaScript — closest to standard HTML |

> Using a fully-featured view engine gives more flexibility and may reduce overall development time, but requires upfront research. Do a brief comparison before deciding.

**Requirements:**

- Create at least **two different view templates**
- Include **navigation** in each view that allows switching between views — a simple anchor link to the other view's URL is sufficient since the default HTTP method is `GET`
- Include a **basic form** in at least one view that sends a `POST` request to a route in your application
  - For now, log the submitted data to the console and send a simple `"success"` response
- Include at least **one route parameter** that modifies what is rendered to the client:

```js
app.get('/user/:id', (req, res) => {
  res.render('profile', { userId: req.params.id });
});
```

---

## Part 2: Middleware

Create at least one piece of middleware, or use third-party middleware for a practical purpose.

A simple example — logging request data:

```js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} — ${new Date().toISOString()}`);
  next();
});
```

Finding a more interesting use case or researching third-party middleware (e.g. `morgan`, `helmet`, `cors`) will benefit you more for practice purposes.

---

## Part 3: Exploring Response Options

**Serve a static local image:**

Use Express's built-in static middleware to serve files from your project directory:

```js
app.use(express.static('public'));
```

Place your image inside the `public/` folder and reference it in your view.

**Add a download button:**

Include a button in one of your views that makes a request to your Express server on click. The route handler should use `res.download()` to send the image file back as a downloadable attachment:

```js
app.get('/download', (req, res) => {
  res.download('./public/your-image.png');
});
```

Research the `res.download()` method in the [Express documentation](https://expressjs.com/en/4x/api.html#res.download) to understand all available options and implement it as you see fit.

---

## Part 4: Open Exploration

Once all of the above functionality is implemented, use remaining time to explore freely.

- Collaborate with peers to brainstorm ideas
- Ask your instructors questions
- Try adding features, new routes, or additional middleware

> This part is not graded but the application must run properly before submission. Comment out anything unfinished that prevents the app from starting.

---

## Part 5: Completion

Upload your project to a GitHub repository and submit it according to the submission instructions above.

---

> **Git reminder:** Commit frequently throughout this assignment. Establishing good Git habits is essential — commit every time something works.
