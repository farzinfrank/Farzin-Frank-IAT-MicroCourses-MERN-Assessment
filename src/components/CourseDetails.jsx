// Import React hooks.
//
// useEffect allows us to perform operations such as
// retrieving data from a backend API.
//
// useState allows the component to remember information
// and update the screen when that information changes.
import { useEffect, useState } from "react";

// Import functions and components from React Router.
//
// useParams extracts dynamic parameters from the URL.
//
// Link allows navigation between pages without
// reloading the entire HTML document.
import { useParams, Link } from "react-router-dom";

// Define the CourseDetails React component.
//
// This component retrieves and displays the complete
// information for one particular course.
function CourseDetails() {

  // --------------------------------------------------
  // 1. RETRIEVE THE COURSE ID FROM THE URL
  // --------------------------------------------------

  // App.jsx defines the route as /courses/:id.
  //
  // useParams() returns an object containing the
  // dynamic parameters from the current URL.
  //
  // Object destructuring extracts the id property
  // from that object.
  //
  // The id represents the unique MongoDB ObjectId
  // of the selected course.
  const { id } = useParams();

  // --------------------------------------------------
  // 2. COMPONENT STATE
  // --------------------------------------------------

  // Store the selected course.
  //
  // course: contains the course object.
  // setCourse: updates the course object.
  // null: initially, no course has been retrieved.
  const [course, setCourse] = useState(null);

  // Track whether the API request is still running.
  //
  // Initially true because we need to retrieve
  // the course before displaying its details.
  const [loading, setLoading] = useState(true);

  // Store an error message if something goes wrong.
  //
  // Initially an empty string because no error
  // has occurred.
  const [error, setError] = useState("");

  // --------------------------------------------------
  // 3. RETRIEVE COURSE DETAILS FROM THE BACKEND
  // --------------------------------------------------

  // useEffect runs after React renders the component.
  //
  // This effect retrieves the selected course when
  // the component first mounts or when the ID changes.
  useEffect(() => {

    // Create an AbortController.
    //
    // AbortController is a built-in browser API
    // that allows us to cancel an HTTP request.
    //
    // For example, if the user leaves this page
    // before the request finishes, we can cancel it.
    const controller = new AbortController();

    // Define an asynchronous function that retrieves
    // the selected course from the Express backend.
    async function fetchCourse() {

      // Indicate that a new request has started.
      setLoading(true);

      // Clear any previous error message.
      setError("");

      // Clear the previous course information.
      //
      // This prevents old course information from
      // being displayed while retrieving another course.
      setCourse(null);

      // Attempt to retrieve the course.
      //
      // If an operation fails, execution moves
      // to the catch section.
      try {

        // Send an HTTP GET request to the backend.
        //
        // The template literal inserts the course ID
        // into the request URL.
        //
        // Example:
        // /api/courses/6b0f63de007e0d275ecfcf98
        //
        // During development, Vite forwards the request
        // to Express and removes the /api prefix.
        //
        // Express uses Mongoose to retrieve the
        // corresponding document from MongoDB Atlas.
        //
        // The signal connects this HTTP request
        // to our AbortController.
        //
        // await waits for the response without
        // blocking the browser's main thread.
        const response = await fetch(
          `/api/courses/${id}`,
          { signal: controller.signal }
        );

        // HTTP status 404 means the requested
        // resource could not be found.
        //
        // Throw a specific error so that the user
        // receives an appropriate message.
        if (response.status === 404) {
          throw new Error("Course not found");
        }

        // response.ok is true for successful HTTP
        // status codes between 200 and 299.
        //
        // If the request was unsuccessful for
        // another reason, throw a general error.
        if (!response.ok) {
          throw new Error("Unable to retrieve course");
        }

        // Read the HTTP response body and convert
        // the JSON into a JavaScript object.
        const data = await response.json();

        // Store the retrieved course in React state.
        //
        // Updating state schedules React to render
        // the component again.
        setCourse(data);

      } catch (err) {

        // This section handles errors that occur
        // during the HTTP request or JSON processing.
        //
        // AbortError means the request was deliberately
        // cancelled using AbortController.
        //
        // Cancelling a request is normal behaviour
        // when the user leaves the page.
        //
        // Therefore, only display errors that are
        // not caused by deliberate cancellation.
        if (err.name !== "AbortError") {
          setError(err.message);
        }

      } finally {

        // finally runs whether the operation
        // succeeds or fails.
        //
        // Check whether the request was cancelled.
        //
        // If it was not cancelled, update the loading
        // state to indicate that the request has finished.
        //
        // This prevents an old cancelled request from
        // changing the loading status of a newer request.
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    // Execute the asynchronous function.
    //
    // Defining a function does not execute it.
    // Calling it starts the HTTP request.
    fetchCourse();

    // Return a cleanup function to React.
    //
    // React executes this function when the component
    // is removed from the screen or before this effect
    // runs again because the ID has changed.
    //
    // abort() cancels the associated fetch request
    // if it is still running.
    return () => controller.abort();

  }, [id]);

  // The dependency array [id] tells React to run
  // this effect when the component first mounts
  // and whenever the course ID changes.

  // --------------------------------------------------
  // 4. DISPLAY THE LOADING MESSAGE
  // --------------------------------------------------

  // If loading is true, return a temporary screen.
  //
  // This is called an early return.
  //
  // The remaining rendering instructions below
  // are not executed during this render.
  if (loading) {
    return (
      <main className="course-details">

        {/* Display a message while waiting
            for the backend response. */}
        <p>Loading course details...</p>

      </main>
    );
  }

  // --------------------------------------------------
  // 5. DISPLAY AN ERROR MESSAGE
  // --------------------------------------------------

  // The || operator means logical OR.
  //
  // Display an error screen if:
  // - An error message exists, OR
  // - No course object is available.
  if (error || !course) {
    return (
      <main className="course-details">

        {/* Use the JavaScript ternary operator
            to choose the appropriate heading.

            condition ? valueIfTrue : valueIfFalse

            If the error is "Course not found",
            display "Course Not Found".

            Otherwise, display a general error heading. */}
        <h1>
          {error === "Course not found"
            ? "Course Not Found"
            : "Unable to Load Course"}
        </h1>

        {/* Display the error message only when
            the error variable contains a value.

            role="alert" helps screen readers
            announce the error message. */}
        {error && <p role="alert">{error}</p>}

        {/* Navigate back to the home page. */}
        <Link to="/">Back to Courses</Link>

      </main>
    );
  }

  // --------------------------------------------------
  // 6. HANDLE THE ENROLMENT BUTTON EVENT
  // --------------------------------------------------

  // Define an event handler function.
  //
  // This function executes when the user clicks
  // the Enrol Now button.
  function handleEnroll() {

    // alert() is a built-in browser function
    // that displays a message in a dialog box.
    //
    // The template literal inserts the selected
    // course title into the message.
    //
    // This is a demonstration of event handling.
    // It does not save an enrolment to MongoDB.
    alert(`Thank you for your interest in ${course.title}!`);
  }

  // --------------------------------------------------
  // 7. DISPLAY THE COMPLETE COURSE INFORMATION
  // --------------------------------------------------

  // If execution reaches this point:
  //
  // - Loading has finished.
  // - No error has occurred.
  // - The course object is available.
  //
  // Return the complete course details screen.
  return (
    <main className="course-details">

      {/* Navigate back to the course catalogue.

          className applies the back-link styling
          defined in App.css. */}
      <Link to="/" className="back-link">
        ← Back to Courses
      </Link>

      {/* Display the selected course title. */}
      <h1>{course.title}</h1>

      {/* Display the course image.

          src contains the image path.

          alt provides alternative text.

          className controls the image appearance
          through App.css. */}
      <img
        src={course.image}
        alt={course.title}
        className="course-details-image"
      />

      {/* Display the complete course description. */}
      <p>{course.description}</p>

      {/* Group the additional course information. */}
      <div className="course-information">

        {/* Display the instructor's name. */}
        <p>
          <strong>Instructor:</strong> {course.instructor}
        </p>

        {/* Display the course duration in hours. */}
        <p>
          <strong>Duration:</strong> {course.duration} hours
        </p>

        {/* Display the course category. */}
        <p>
          <strong>Category:</strong> {course.category}
        </p>

      </div>

      {/* Display the list of course modules. */}
      <section className="course-modules">

        <h2>Course Modules</h2>

        {/* ol creates an ordered (numbered) HTML list. */}
        <ol>

          {/* map() iterates through the modules array.

              module contains the current module name.

              index contains its position in the array,
              starting from zero.

              Each module becomes an HTML list item.

              key helps React identify each list item.
              Using the index is acceptable here because
              this list is displayed without interactive
              reordering or individual item editing. */}
          {course.modules.map((module, index) => (
            <li key={index}>{module}</li>
          ))}

        </ol>

      </section>

      {/* Display the enrolment button.

          type="button" identifies a regular button
          rather than a form submission button.

          className applies the button styling.

          onClick registers the handleEnroll function
          as the click event handler.

          Notice that handleEnroll has no parentheses.
          We pass the function itself to React so that
          it executes only when the user clicks. */}
      <button
        type="button"
        className="enroll-button"
        onClick={handleEnroll}
      >
        Enrol Now
      </button>

    </main>
  );
}

// Export the component as the default export.
//
// App.jsx imports this component and displays it
// when the browser URL matches /courses/:id.
export default CourseDetails;