// Import two React hooks.
//
// useState allows a component to remember information
// and update the screen when that information changes.
//
// useEffect allows a component to perform operations
// such as retrieving data from a backend API.
import { useEffect, useState } from "react";

// Import Link from React Router.
//
// Link allows users to navigate between React pages
// without reloading the entire HTML document.
import { Link } from "react-router-dom";

// Import our reusable CourseCard component.
//
// Instead of writing the same HTML for every course,
// we use this component to display each course.
import CourseCard from "./CourseCard.jsx";

// Define the HomePage React component.
//
// This component is responsible for retrieving courses
// and displaying the published course catalogue.
function HomePage() {

  // --------------------------------------------------
  // 1. COMPONENT STATE
  // --------------------------------------------------

  // Create a state variable called courses.
  //
  // courses: contains the list of courses.
  // setCourses: updates the list of courses.
  // []: initially, the list is an empty array.
  //
  // When setCourses is called, React schedules
  // the component to render again with the new data.
  const [courses, setCourses] = useState([]);

  // Create a state variable to track loading.
  //
  // loading: indicates whether data is being retrieved.
  // setLoading: changes the loading status.
  // true: initially, we are waiting for the API response.
  const [loading, setLoading] = useState(true);

  // Create a state variable to store error messages.
  //
  // error: contains the error message.
  // setError: updates the error message.
  // "": initially, there is no error.
  const [error, setError] = useState("");

  // --------------------------------------------------
  // 2. RETRIEVE COURSES FROM THE BACKEND
  // --------------------------------------------------

  // useEffect runs after React renders the component.
  //
  // We use it to retrieve courses when HomePage
  // is first mounted (added to the screen).
  useEffect(() => {

    // Define an asynchronous function.
    //
    // async allows us to use await inside this function.
    // This lets us wait for operations such as HTTP
    // requests without blocking the browser's main thread.
    async function fetchCourses() {

      // try contains instructions that might fail.
      // If an error occurs, execution moves to catch.
      try {

        // Send an HTTP GET request using the browser's
        // built-in fetch function.
        //
        // React requests: /api/courses
        //
        // During development, Vite forwards this request
        // to the Express backend and removes /api.
        //
        // Express receives:
        // http://localhost:3000/courses
        //
        // Express retrieves the courses from MongoDB Atlas
        // using Mongoose and returns them as JSON.
        //
        // await waits for the HTTP response before
        // continuing this asynchronous function.
        const response = await fetch("/api/courses");

        // response.ok is true when the HTTP status code
        // indicates success (200 to 299).
        //
        // The ! operator means NOT.
        //
        // If the response is not successful,
        // create and throw an error.
        if (!response.ok) {
          throw new Error("Unable to retrieve courses");
        }

        // Read the response body and parse the JSON.
        //
        // The resulting data is a JavaScript array
        // containing the course objects.
        const data = await response.json();

        // Filter the array to include visible courses.
        //
        // filter() examines every course in the array
        // and creates a new array containing only
        // the courses that satisfy the condition.
        //
        // !== means strictly not equal.
        //
        // A course is displayed unless isPublished
        // is explicitly set to false.
        //
        // This also supports older database records
        // that do not contain an isPublished field.
        const publishedCourses = data.filter(
          (course) => course.isPublished !== false
        );

        // Store the filtered courses in React state.
        //
        // React schedules another render so that
        // the retrieved courses appear on the screen.
        setCourses(publishedCourses);

      } catch (err) {

        // This section runs if an error occurs
        // during the API request or data processing.
        //
        // err.message contains the error description.
        //
        // Store the message in React state so that
        // it can be displayed to the user.
        setError(err.message);

      } finally {

        // finally runs whether the operation
        // succeeds or fails.
        //
        // The request has finished, so we no longer
        // need to display the loading message.
        setLoading(false);
      }
    }

    // Call the asynchronous function defined above.
    //
    // Defining a function does not execute it.
    // We must call it to start retrieving the courses.
    fetchCourses();

  }, []);

  // The empty dependency array [] tells React
  // to run this effect when the component mounts.
  //
  // Changes to the courses, loading or error state
  // do not cause this effect to run again.
  //
  // React StrictMode may run the effect an additional
  // time during development.

  // --------------------------------------------------
  // 3. DISPLAY THE USER INTERFACE
  // --------------------------------------------------

  // Return JSX describing the page's appearance.
  //
  // JSX allows us to write HTML-like markup
  // inside JavaScript.
  return (

    // main represents the primary content of the page.
    //
    // className connects this element to CSS styling
    // defined in App.css.
    <main className="home-page">

      {/* -------------------------------------------
          3.1 Academy heading and introduction
          ------------------------------------------- */}

      <header className="home-header">

        {/* Display the main academy heading. */}
        <h1>The Curious Minds Academy</h1>

        {/* Display the academy slogan. */}
        <p className="tagline">
          Learn. Experiment. Build. Repeat.
        </p>

        {/* Display a short description of the academy.
            &amp; is the HTML representation of &. */}
        <p className="academy-description">
          Explore courses in Web Development, Data Analytics,
          Artificial Intelligence &amp; Cybersecurity.
        </p>

      </header>

      {/* -------------------------------------------
          3.2 Course catalogue
          ------------------------------------------- */}

      <section className="courses-section">

        {/* Link navigates to the administration page.

            The "to" property specifies the destination.

            App.jsx contains the corresponding route
            that displays the ManageCourses component.

            className applies styling from App.css. */}
        <p>
          <Link
            to="/manage-courses"
            className="manage-back-link"
          >
            Manage Courses
          </Link>
        </p>

        {/* Display the course catalogue heading. */}
        <h2>Available Courses</h2>

        {/* -----------------------------------------
            3.3 Loading message
            ----------------------------------------- */}

        {/* && is the logical AND operator.

            If loading is true, React displays
            the paragraph.

            If loading is false, React does not
            display the paragraph. */}
        {loading && <p>Loading courses...</p>}

        {/* -----------------------------------------
            3.4 Error message
            ----------------------------------------- */}

        {/* Display the error paragraph only when
            the error variable contains a message.

            role="alert" helps assistive technologies
            such as screen readers announce the error.

            {error} inserts the JavaScript value
            into the JSX output. */}
        {error && <p role="alert">Error: {error}</p>}

        {/* -----------------------------------------
            3.5 Display the courses
            ----------------------------------------- */}

        {/* Display the course grid only when:

            !loading: the request has finished.
            !error: no error has occurred.

            Both conditions must be true. */}
        {!loading && !error && (

          // Apply the course grid layout from App.css.
          <div className="courses-grid">

            {/* map() examines every course in the array.

                For each course, it creates a CourseCard
                React element.

                The arrow function receives one course
                at a time from the array. */}
            {courses.map((course) => (

              // Create one reusable CourseCard component.
              //
              // key identifies this element uniquely
              // within the list using its MongoDB ID.
              //
              // course={course} passes the course object
              // to CourseCard as a property (prop).
              <CourseCard
                key={course._id}
                course={course}
              />

            ))}

          </div>
        )}

      </section>

    </main>
  );
}

// Export HomePage as the default component.
//
// This allows App.jsx to import HomePage and display
// it when the browser navigates to the "/" route.
export default HomePage;