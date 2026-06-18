# Task Manager Application

## Project Overview

This project is built using:

- HTML
- CSS
- Vanilla JavaScript

No frameworks or libraries were used.

---

# Browser Rendering Pipeline

## Parsing

The browser reads HTML and CSS files.

---

## Tokenization

The parser breaks source code into small units called tokens.

Example:

```html
<h1>Hello</h1>
```

Tokens:

- Opening Tag
- Text
- Closing Tag

## DOM Tree

The browser converts HTML into a tree structure called the DOM Tree.

Example:

HTML → DOM Nodes

## CSSOM Tree

The browser converts CSS into a CSSOM Tree.

This contains styling information.

## Render Tree

Render Tree is created using:

DOM Tree + CSSOM Tree

The browser uses this tree to paint elements on the screen.

---

# Attributes vs Properties

Attributes exist in HTML.

Example:

```html
<div data-status="pending"></div>
```

Properties exist on JavaScript objects.

Example:

```js
element.dataset.status
```

Methods used:

- getAttribute()
- setAttribute()
- removeAttribute()
- hasAttribute()

---

# Event Bubbling

Event Bubbling flows:

Child → Parent → Grandparent

Example:

Button Click

↓

Parent

↓

Grandparent

---

# Event Capturing

Capturing flows:

Grandparent → Parent → Child

Uses:

```js
addEventListener("click", handler, true)
```

---

# Event Delegation

Instead of attaching listeners to every button, a single listener is attached to the parent container.

Benefits:

- Better performance
- Less memory usage
- Handles dynamic elements

Example:

```js
taskContainer.addEventListener("click", handler)
```

---

# Features

- Add Task
- Edit Task
- Complete Task
- Delete Task
- Theme Toggle
- Event Delegation
- Event Bubbling Demo
- Event Capturing Demo
- Browser Rendering Pipeline Section
