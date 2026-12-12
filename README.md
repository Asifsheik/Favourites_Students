# 🎓 Favourite Students – React Application

A simple React application developed as part of my React learning journey. This project focuses on understanding **Context API, React Router, State Management, and Conditional Rendering** by building a student favourite management system.

## 📌 Project Overview

The application displays a list of students and allows users to add their favourite students to a separate list.

Users can navigate between the Student List and Favourite Students pages using React Router. The application uses React Context API to share student data and manage favourite students across different components without prop drilling.

## ✨ Features

- **Student List:** Displays a list of available students.
- **Add to Favourite:** Add students to the favourite list.
- **Favourite Students:** View all selected favourite students.
- **Remove Favourite:** Remove students from the favourite list.
- **Button State Management:** Once a student is added, the Add to Favourite button becomes disabled.
- **Conditional Rendering:** Button text and styles change based on the student's favourite status.
- **Navigation:** Navigate between pages using React Router.
- **Shared State:** Manage and access student data across components using Context API.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- React Router DOM
- React Context API
- React Hooks (`useState`, `useContext`)
- Tailwind CSS
- Vite

## 📂 Project Structure

```text
src/
│
├── components/
│   ├── Studentdata.jsx
│   └── Studentlist.jsx
│   └── Favstudents.jsx
│
├── App.jsx
├── main.jsx
└── index.css


## 🧠 React Concepts Learned

### 1. Context API (`createContext` and `useContext`)

Learned how to create a global context to share student data and favourite student information between components without passing props manually.

### 2. State Management (`useState`)

Used `useState` to maintain the student list and favourite student array.

### 3. React Router

Implemented page navigation using:
- `BrowserRouter`
- `Routes`
- `Route`
- `NavLink`

### 4. Array Methods

Practised JavaScript array methods to manage student information:

- `map()` – Display the student list dynamically.
- `filter()` – Remove selected students and check favourite status.
- `filter()` – Check whether a student already exists in the favourite list based on the array length.

### 5. Conditional Rendering

Implemented conditional rendering to:
- Change button text based on favourite status.
- Disable the Add to Favourite button after selection.
- Display an appropriate message when the favourite list is empty.

### 6. Component-Based Architecture

Separated the application into reusable components and managed shared data through Context API.


## 🎯 Learning Objective

The main objective of this project was to understand how React Context API and React Router work together in a multi-component application.

Through this practice project, I gained hands-on experience with global state management, component communication, navigation, array manipulation, and conditional UI rendering.

---

**Learning by Building | React Practice Project 🚀**