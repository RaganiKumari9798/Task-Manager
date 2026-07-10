# 📝 Task Manager

Task Manager is a simple and responsive web application that helps users organize and track daily tasks efficiently.
Users can add, edit, delete, search, and mark tasks as completed with all data stored in Local Storage.
The project also includes Dark Mode, a Browser Rendering Pipeline visualization, and demonstrates key JavaScript DOM concepts.

## 🚀 Features

- ➕ Add New Task
- ✏️ Edit Existing Task
- 🗑️ Delete Task
- 🧹 Clear All Tasks
- ✅ Mark Task as Completed
- 🔍 Search Tasks
- 🌙 Dark / Light Theme Toggle
- 💾 Local Storage Support
- 📊 Task Status Count (All, To Do, In Progress, Completed)
- 📅 Due Date Support
- 💻 Browser Rendering Pipeline Popup

---

# 📂 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage

---

## 🚀 Live Demo

## 🔗 Live Website: 
https://raganikumari9798.github.io/Task-Manager/

## 📸 Screenshots

### ☀️ Light Mode

<img width="1910" height="976" alt="Image" src="https://github.com/user-attachments/assets/97b6ea16-76c6-4310-b925-dc74aee882a2" />

---

### 🌙 Dark Mode

<img width="1917" height="966" alt="Image" src="https://github.com/user-attachments/assets/3d5d16e1-e804-4c06-929d-44cf75a6b95c" />

---

## 🚀 Getting Started

1. Clone the repository.
```bash
git clone https://github.com/RaganiKumari9798/Task-Manager.git
```

2. Open the project folder.

3. Open `index.html` in your browser or run it using **Live Server** in VS Code.

## 🌐 Live Demo

https://raganikumari9798.github.io/Task-Manager/

---

# 📘 Browser Rendering Concepts

## Parsing
Parsing is the process where the browser reads the HTML document and analyzes its structure. It identifies HTML elements, attributes, and text content so they can be processed further.

## Tokenization
During tokenization, the browser breaks the HTML code into small units called **tokens**. These tokens represent HTML tags, attributes, and text, which are later used to build the DOM Tree.

## DOM Tree
The **Document Object Model (DOM) Tree** is a tree-like representation of all HTML elements on the webpage. JavaScript uses the DOM to access, modify, add, or remove elements dynamically.

## CSSOM Tree
The **CSS Object Model (CSSOM) Tree** is created by parsing all CSS files and style rules. It stores the styling information for every HTML element.

## Render Tree
The **Render Tree** is formed by combining the DOM Tree and CSSOM Tree. It contains only the visible elements that need to be displayed on the screen and is used for layout and painting.

---

# 📘 JavaScript Event Concepts

## Event Bubbling
Event Bubbling is the default event propagation behavior in JavaScript. When an event occurs on a child element, it first executes on that element and then bubbles upward through its parent elements.

**Flow:** Child → Parent → Grandparent → Document

## Event Capturing
Event Capturing is the opposite of bubbling. The event starts from the outermost parent element and travels downward until it reaches the target element.

**Flow:** Document → Grandparent → Parent → Child

## Event Delegation
Event Delegation is a technique where a single event listener is attached to a parent element instead of multiple child elements. The parent handles events triggered by its children using event bubbling, making the application more efficient and easier to maintain.

# 📁 Project Structure

```
Task-Manager/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── logopic.jpeg
└── bottom-pic.png
```

## 🤝 Contribution

Contributions are welcome!

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Commit and push your changes.
5. Open a Pull Request.

---

# 👩‍💻 Author

**Ragani Kumari**

- GitHub: https://github.com/RaganiKumari9798

- Live Project: https://raganikumari9798.github.io/Task-Manager/ 

---

# ⭐ Thank You

Thank you for visiting this project.
Feel free to fork, star, and contribute.
