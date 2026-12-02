// Import the routing components from React Router.
//
// BrowserRouter: manages browser URLs and navigation.
// Routes: contains the application's route definitions.
// Route: connects a particular URL to a React component.
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import the component that displays the course catalogue.
import HomePage from "./components/HomePage.jsx";

// Import the component that displays an individual course.
import CourseDetails from "./components/CourseDetails.jsx";

// Import the component used to create, update,
// publish and unpublish courses.
import ManageCourses from "./components/ManageCourses.jsx";

// Define the main application component.
//
// A React component is a function that returns JSX.
// JSX describes what React should display in the browser.
function App() {

  // Return the application's routing structure.
  return (

    // BrowserRouter enables navigation between pages
    // without reloading the entire HTML document.
    <BrowserRouter>

      {/* Routes examines the current browser URL
          and selects the matching Route. */}
      <Routes>

        {/* Home page route.
            When the browser URL is "/",
            React displays the HomePage component. */}
        <Route path="/" element={<HomePage />} />

        {/* Course details route.
            The ":id" is a dynamic URL parameter.
            It represents the unique MongoDB ID of a course.

            CourseDetails can retrieve this ID using
            the useParams() function from React Router. */}
        <Route path="/courses/:id" element={<CourseDetails />} />

        {/* Course administration route.
            When the user navigates to "/manage-courses",
            React displays the ManageCourses component. */}
        <Route path="/manage-courses" element={<ManageCourses />} />

      </Routes>

    </BrowserRouter>
  );
}

// Export the App component so that other files can import it.
// In our application, main.jsx imports and renders App.
export default App;