// Import Link from the React Router library.
//
// Link allows users to navigate between React pages
// without reloading the entire HTML document.
import { Link } from "react-router-dom";

// Define a reusable React component called CourseCard.
//
// The component receives information from its parent
// component, HomePage, through properties called props.
//
// { course } uses JavaScript object destructuring
// to extract the course property from the props object.
//
// Each course contains information such as:
// _id, title, image, shortDescription and duration.
function CourseCard({ course }) {

  // Return the JSX describing how an individual
  // course should appear on the screen.
  return (

    // The article element represents an independent
    // piece of content, in this case a course card.
    //
    // className connects the element to the
    // .course-card CSS selector in App.css.
    <article className="course-card">

      {/* Display the course image.

          src specifies the location of the image.

          course.image contains the image path
          retrieved from MongoDB through the API.

          alt provides alternative text if the image
          cannot be displayed and helps screen readers.

          className applies the image styling
          defined in App.css. */}
      <img
        src={course.image}
        alt={course.title}
        className="course-card-image"
      />

      {/* Create a container for the course information.

          The CSS class controls the layout,
          spacing and appearance of this content. */}
      <div className="course-card-content">

        {/* Display the course title.

            Curly brackets allow us to insert
            JavaScript values into JSX. */}
        <h2>{course.title}</h2>

        {/* Display the short course description
            received from the parent component. */}
        <p>{course.shortDescription}</p>

        {/* Display the course duration.

            strong gives the Duration label emphasis.

            course.duration contains the number
            of hours required to complete the course. */}
        <p>
          <strong>Duration:</strong> {course.duration} hours
        </p>

        {/* Create a navigation link to the course details.

            The backticks create a JavaScript
            template literal.

            ${course._id} inserts the unique MongoDB
            ObjectId into the URL.

            For example:
            /courses/6b0f63de007e0d275ecfcf98

            React Router matches this URL against
            the /courses/:id route in App.jsx.

            CourseDetails.jsx then uses the ID
            to retrieve the selected course.

            className applies the button-like styling
            defined in App.css. */}
        <Link
          to={`/courses/${course._id}`}
          className="course-details-button"
        >
          View Details
        </Link>

      </div>

    </article>
  );
}

// Export CourseCard as the default component.
//
// This allows HomePage.jsx to import and reuse
// CourseCard for every published course.
export default CourseCard;