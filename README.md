# Custom React Web Application - Laptop Store Manager

This project is a React web application developed as an assignment for the **FER202 (ReactJS)** course. The application functions as a **Laptop Store Inventory & Comparison Manager**, facilitating full-stack mock operations, dynamic product detail rendering, and responsive controls using modern state management and routing.

---

## 🚀 How to Run the Application

This project runs a frontend development server and a local REST API server concurrently. Follow these steps to get started:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (version 18 or above recommended) installed on your system.

### 1. Install Dependencies
Navigate to the project root directory and run:
```bash
npm install
```

### 2. Start the Application
Run the start script to launch both the **Vite dev server** (port 3000) and the **JSON Mock Server** (port 3001) concurrently:
```bash
npm start
```
*   **Vite Dev Server URL:** [http://localhost:3000](http://localhost:3000)
*   **Mock JSON API URL:** [http://localhost:3001/products](http://localhost:3001/products)

---

## 🎯 Learning Outcomes (LO1 - LO8) Explanations

The project fulfills all course Learning Outcomes as follows:

*   **LO1 (Setup & Version Control):** Built using **Vite + React** as a high-performance workspace configuration. Managed with Git version control showing **5 separate sequential commits** describing development progression (`git log --oneline`).
*   **LO2 (Class vs Functional Components):** The metrics cards are implemented in both Class (`InfoDisplayClass.jsx`) and Functional (`InfoDisplayFunctional.jsx`) paradigms. Both components consume dynamic props and destructure them accordingly.
*   **LO3 (JSX & ES6):** Extensively utilizes arrow functions for event handlers and slice reducers, template literals for dynamic string expressions (such as price formatting and conditional classes), and destructuring for props, local states, and slice payloads.
*   **LO4 (Styling & Design):** Structured layout using `React-Bootstrap` (Navbar, Grid, Tables, Cards). Leverages custom CSS overrides in `index.css` to deliver a premium slate/glassmorphism dark aesthetic, customized card hovers, transition entry animations, and responsive forms.
*   **LO5 (React Router):** Implements `react-router-dom` with the following active paths:
    *   Home Page: `/`
    *   Main Feature Page: `/feature`
    *   Product Details Page: `/feature/:id`
    *   Edit Product Page: `/feature/:id/edit`
    *   About Page: `/about`
*   **LO6 (Hooks & State):** Local component parameters (e.g. form fields, validation states, and search configurations) are managed via `useState`. API fetching and lifecycle setups are managed through `useEffect` hooks.
*   **LO7 (API Integration & Lazy Loading):** Integrates **Axios** to perform REST requests (`GET`, `POST`, `PUT`, `DELETE`) with full handling for loading spinners and network error displays. For bundle optimization, the Main Feature (`ProductManager.jsx`) is **lazy-loaded** using `React.lazy` and wrapped in `Suspense`.
*   **LO8 (Global State & Redux):** Global state is managed via **Redux Toolkit (RTK)**. The catalog catalog lists are synced in the store through Async Thunks. In addition, a comparison registry state is managed globally, and its count is synced directly inside the navbar header.

---

## 💡 Application Features & Structure

1.  **Welcome Dashboard (Home Page):** Showcases overall store statistics using the class and functional reusable components (e.g. total laptops catalog size, size of the comparison list, and current top promotion item).
2.  **Inventory Catalog Manager (Main Feature):** Supports switching between **Card Grid View** (for marketing view) and **Table Admin View** (for store administrators).
3.  **CRUD Actions:**
    *   *Create:* Fill out the Add Product form to post a new model to the database.
    *   *Read:* Browse the catalog list; click "View Details" to open a specific product detail page.
    *   *Update:* Click "Edit" on the detail page or admin table to load the Edit Form, sending a `PUT` transaction to the backend database.
    *   *Delete:* Click the delete button to perform an API `DELETE` query and remove the laptop from the catalog.
4.  **Laptop Comparison (Redux Demo):** Toggle the star icon on any card or details page to add/remove it from the comparison queue. The global count is immediately reflected in the header navbar.

---

## 🤝 Student & Resource Transparency

*   **Student Name:** Nguyen Duy
*   **Class:** FER202 - ReactJS
*   **Individual Assignment:** 100% individual submission.
*   **Resource Transparency:** All laptop descriptions, prices, original current prices, and imagery assets are sourced directly from FPT University course files (`asm.docx` and seed images). No external assets are loaded, ensuring fully offline capabilities.
