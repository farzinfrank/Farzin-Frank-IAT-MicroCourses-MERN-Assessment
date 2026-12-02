// Import the React library.
// React provides the tools needed to create and manage
// user interface components.
import React from "react";

// Import ReactDOM from the React DOM client library.
// ReactDOM connects React components to the browser's
// HTML Document Object Model (DOM).
import ReactDOM from "react-dom/client";

// Import our main application component from App.jsx.
// App is the parent component of our React application.
import App from "./App.jsx";

// Import the application's stylesheet.
// This file contains the colours, fonts, layouts,
// spacing and responsive design rules for our application.
import "./App.css";

// Find the HTML element with the ID "root" in index.html.
//
// createRoot() creates a React root inside that HTML element.
//
// render() tells React which component to display
// inside the root element.
ReactDOM.createRoot(document.getElementById("root")).render(

  // StrictMode enables additional development checks.
  // It helps developers identify potential problems
  // and incorrect use of React features.
  //
  // These additional checks do not run in production.
  <React.StrictMode>

    {/* Load and display our main application component. */}
    <App />

  </React.StrictMode>
);