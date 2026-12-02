// Import React Hooks.
//
// useState stores information that can change while the page is open.
// useEffect runs operations such as retrieving data from the backend.
import { useEffect, useState } from "react";

// Link allows navigation between React pages without reloading
// the entire website.
import { Link } from "react-router-dom";


// ============================================================
// 1. API CONFIGURATION
// ============================================================

// All frontend API requests start with /api.
//
// During development, Vite forwards these requests to the
// Express backend running on port 3000.
//
// Express then communicates with MongoDB Atlas.
const API_URL = "/api";


// ============================================================
// 2. COURSE IMAGE LIBRARY
// ============================================================

// Vite discovers all files inside the public/images directory.
//
// import.meta.glob is a Vite feature that allows us to discover
// multiple files without importing each image individually.
//
// Object.keys returns the file paths from the resulting object.
//
// Example:
// /public/images/python.jpg
//
// The map operation removes /public because the browser accesses
// public files directly from the website's root directory.
//
// Final result:
// /images/python.jpg
const imageFiles = Object.keys(
  import.meta.glob("/public/images/*", {
    eager: true,
    query: "?url",
    import: "default",
  })
)
  // Keep only supported image file extensions.
  .filter((path) => /\.(png|jpe?g|webp|gif|svg)$/i.test(path))

  // Remove /public from the beginning of each path.
  .map((path) => path.replace(/^\/public/, ""))

  // Arrange the image paths alphabetically.
  .sort();


// Return only the filename from an image path.
//
// Example:
// /images/python.jpg becomes python.jpg
function getImageName(path) {
  return path.split("/").pop();
}


// ============================================================
// 3. EMPTY FORM
// ============================================================

// Create an empty form containing default values.
//
// This function is used when the page first opens or when
// no course has been selected.
//
// The form is used to edit existing courses, not create new ones.
function emptyForm() {
  return {
    title: "",
    shortDescription: "",
    description: "",
    instructor: "",
    duration: 1,
    category: "",
    image: "",
    modules: "",
    isPublished: true,
  };
}


// ============================================================
// 4. CONVERT DATABASE RECORD INTO FORM VALUES
// ============================================================

// MongoDB returns a course as a JavaScript object.
//
// This function converts that object into values suitable
// for displaying inside HTML input fields and textareas.
function courseToForm(course) {
  return {
    // The ?? operator provides a default value if the original
    // value is null or undefined.
    title: course.title ?? "",
    shortDescription: course.shortDescription ?? "",
    description: course.description ?? "",
    instructor: course.instructor ?? "",
    duration: course.duration ?? 1,
    category: course.category ?? "",
    image: course.image ?? "",

    // MongoDB stores course modules as an array.
    //
    // Example:
    // ["Introduction", "Variables", "Functions"]
    //
    // join("\n") converts the array into separate lines
    // so the modules can be edited inside a textarea.
    modules: Array.isArray(course.modules)
      ? course.modules.join("\n")
      : "",

    // Older records without isPublished are treated as published.
    // Only an explicit false value means unpublished.
    isPublished: course.isPublished !== false,
  };
}


// ============================================================
// 5. PROCESS API RESPONSES
// ============================================================

// This reusable asynchronous function reads responses
// received from the Express backend.
//
// It is used by both GET and PUT requests.
async function readApiResponse(response) {
  // Read the HTTP response body as text.
  //
  // A response body can normally be consumed only once.
  const text = await response.text();

  let data;

  try {
    // Convert JSON text into a JavaScript object.
    // An empty response becomes an empty object.
    data = text ? JSON.parse(text) : {};
  } catch {
    // Handle unexpected responses, such as an HTML error page
    // returned by Express instead of JSON.
    throw new Error(
      `The server returned an invalid response (HTTP ${response.status}).`
    );
  }

  // response.ok is true for successful HTTP status codes
  // between 200 and 299.
  if (!response.ok) {
    // Use the most useful error message returned by Express.
    throw new Error(
      data?.details ||
      data?.error ||
      data?.message ||
      `Request failed: HTTP ${response.status}`
    );
  }

  // Return the successfully processed response.
  return data;
}


// ============================================================
// 6. MANAGE COURSES REACT COMPONENT
// ============================================================

// This is the main administration component.
//
// It allows the administrator to:
//
// - View all courses.
// - Select an existing course.
// - Edit course information.
// - Select a course image.
// - Publish or unpublish a course.
// - Save changes through the Express API.
export default function ManageCourses() {

  // ----------------------------------------------------------
  // 6.1 REACT STATE VARIABLES
  // ----------------------------------------------------------

  // Store the complete catalogue retrieved from MongoDB.
  // This includes published and unpublished courses.
  const [courses, setCourses] = useState([]);

  // Store the MongoDB _id of the currently selected course.
  const [selectedId, setSelectedId] = useState("");

  // Store the values currently displayed in the editing form.
  //
  // Passing emptyForm without parentheses allows React
  // to call the function during initialisation.
  const [form, setForm] = useState(emptyForm);

  // Indicates whether the initial GET request is running.
  const [loading, setLoading] = useState(true);

  // Indicates whether a PUT request is currently running.
  // This prevents additional editing while saving.
  const [saving, setSaving] = useState(false);

  // Store feedback messages displayed to the user.
  const [message, setMessage] = useState("");

  // Store the type of message: success or error.
  // CSS uses this value to apply the appropriate styling.
  const [messageType, setMessageType] = useState("");


  // ----------------------------------------------------------
  // 6.2 RETRIEVE COURSES FROM THE BACKEND
  // ----------------------------------------------------------

  // useEffect runs after the component is displayed.
  //
  // The empty dependency array [] means this operation runs
  // when the component mounts, rather than after every update.
  useEffect(() => {

    // Define an asynchronous function because retrieving
    // information from the backend takes time.
    async function loadCourses() {
      try {
        // Send a GET request to the Express API.
        //
        // Frontend: /api/courses
        // Express:  /courses
        const response = await fetch(`${API_URL}/courses`);

        // Convert the API response into JavaScript data.
        const data = await readApiResponse(response);

        // Confirm that the backend returned an array of courses.
        if (!Array.isArray(data)) {
          throw new Error(
            "The API did not return a course list."
          );
        }

        // Store the retrieved courses in React state.
        // React automatically updates the displayed catalogue.
        setCourses(data);

      } catch (error) {
        // Display an error if the request fails.
        setMessage(error.message);
        setMessageType("error");

      } finally {
        // Stop displaying the loading message regardless
        // of whether the request succeeded or failed.
        setLoading(false);
      }
    }

    // Execute the asynchronous function.
    loadCourses();

  }, []);


  // ----------------------------------------------------------
  // 6.3 FIND THE SELECTED COURSE
  // ----------------------------------------------------------

  // find() searches the course array and returns the first
  // course whose MongoDB _id matches selectedId.
  //
  // If no matching course exists, it returns undefined.
  const selectedCourse = courses.find(
    (course) => course._id === selectedId
  );

  // Determine the selected course's current publication status.
  //
  // This avoids repeating the same comparison throughout
  // the JSX code.
  const isPublished =
    selectedCourse != null &&
    selectedCourse.isPublished !== false;


  // ----------------------------------------------------------
  // 6.4 CALCULATE DASHBOARD STATISTICS
  // ----------------------------------------------------------

  // filter() creates an array containing only published courses.
  // length returns the number of records in that array.
  const publishedCount = courses.filter(
    (course) => course.isPublished !== false
  ).length;

  // Calculate unpublished courses by subtracting the
  // published count from the total number of courses.
  const unpublishedCount =
    courses.length - publishedCount;


  // ----------------------------------------------------------
  // 6.5 SELECT A COURSE
  // ----------------------------------------------------------

  // This event handler runs when the user selects a course
  // from the dropdown list.
  function selectCourse(event) {

    // Read the selected MongoDB document ID.
    const id = event.target.value;

    // Find the corresponding course in the local catalogue.
    const course = courses.find(
      (item) => item._id === id
    );

    // Remember which course has been selected.
    setSelectedId(id);

    // Populate the form with the selected course.
    // If no course is selected, reset to an empty form.
    setForm(course ? courseToForm(course) : emptyForm());

    // Remove feedback messages from the previous selection.
    setMessage("");
    setMessageType("");
  }


  // ----------------------------------------------------------
  // 6.6 HANDLE CHANGES TO FORM FIELDS
  // ----------------------------------------------------------

  // This single event handler is shared by all editable
  // text fields, number fields, dropdowns and textareas.
  function handleChange(event) {

    // Extract the name and value of the changed HTML field.
    //
    // Example:
    // name  = "title"
    // value = "Python Programming"
    const { name, value } = event.target;

    // Update the form while preserving all other field values.
    setForm((previous) => ({
      ...previous,

      // The square brackets create a dynamic property name.
      // Only the field that changed is updated.
      [name]: value,
    }));
  }


  // ----------------------------------------------------------
  // 6.7 PREPARE DATA FOR THE BACKEND
  // ----------------------------------------------------------

  // Convert the editable form into an object suitable
  // for sending to the Express API.
  function buildPayload() {
    return {
      // trim() removes unnecessary spaces from the beginning
      // and end of each text value.
      title: form.title.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      instructor: form.instructor.trim(),

      // HTML input values are normally strings.
      // Convert duration into a JavaScript number.
      duration: Number(form.duration),

      category: form.category.trim(),
      image: form.image,

      // Convert the multiline modules textarea back
      // into an array for storing in MongoDB.
      modules: form.modules

        // Create one array element for each line.
        .split("\n")

        // Remove unnecessary spaces from each module.
        .map((module) => module.trim())

        // Remove empty lines.
        .filter(Boolean),

      isPublished: form.isPublished,
    };
  }


  // ----------------------------------------------------------
  // 6.8 UPDATE AN EXISTING COURSE
  // ----------------------------------------------------------

  // This reusable function sends a PUT request to Express.
  //
  // It is used for:
  // 1. Saving edited course information.
  // 2. Publishing or unpublishing a course.
  //
  // publicationOnly tells the function whether to preserve
  // unsaved edits in the other form fields.
  async function updateCourse(
    payload,
    successMessage,
    publicationOnly = false
  ) {

    // Do not send a request if no course is selected
    // or another update is already running.
    if (!selectedId || saving) return;

    // Disable editing controls while the request is running.
    setSaving(true);

    // Clear previous feedback messages.
    setMessage("");
    setMessageType("");

    try {
      // Send the updated values to the Express backend.
      const response = await fetch(
        `${API_URL}/courses/${selectedId}`,
        {
          // PUT updates an existing course.
          method: "PUT",

          // Tell Express that the request body contains JSON.
          headers: {
            "Content-Type": "application/json",
          },

          // Convert the JavaScript object into JSON text
          // before transmitting it over HTTP.
          body: JSON.stringify(payload),
        }
      );

      // Read the updated course returned by Express.
      const updated = await readApiResponse(response);

      // Verify that the returned record is the course
      // we requested to update.
      if (!updated || updated._id !== selectedId) {
        throw new Error(
          "The API returned an unexpected course update response."
        );
      }

      // Update the local catalogue only after the database
      // update has succeeded.
      //
      // map() creates a new array.
      // Replace the updated course and retain every other course.
      setCourses((previous) =>
        previous.map((course) =>
          course._id === updated._id
            ? updated
            : course
        )
      );

      // If only publication status was changed, preserve
      // any other unsaved edits currently in the form.
      if (publicationOnly) {
        setForm((previous) => ({
          ...previous,
          isPublished: updated.isPublished !== false,
        }));
      } else {
        // For a complete save, display the actual values
        // returned by the backend.
        setForm(courseToForm(updated));
      }

      // Inform the user that the update succeeded.
      setMessage(successMessage);
      setMessageType("success");

    } catch (error) {
      // Display the error returned by the API.
      setMessage(error.message);
      setMessageType("error");

    } finally {
      // Re-enable the editing controls.
      setSaving(false);
    }
  }


  // ----------------------------------------------------------
  // 6.9 SAVE COURSE INFORMATION
  // ----------------------------------------------------------

  // This function runs when the Save Changes button is pressed.
  function saveCourse(event) {

    // Prevent the browser's default form submission behaviour,
    // which would otherwise reload the page.
    event.preventDefault();

    // Prepare the form data and send it to the backend.
    updateCourse(
      buildPayload(),
      "Course changes saved successfully."
    );
  }


  // ----------------------------------------------------------
  // 6.10 PUBLISH OR UNPUBLISH A COURSE
  // ----------------------------------------------------------

  // Publication controls whether a course appears
  // on the public Home page.
  //
  // Unpublishing does not delete the MongoDB document.
  function togglePublication() {

    if (!selectedCourse || saving) return;

    // Reverse the current publication status.
    //
    // true becomes false.
    // false becomes true.
    const nextPublished = !isPublished;

    // Send only isPublished to the backend.
    // All other stored database fields remain unchanged.
    updateCourse(
      { isPublished: nextPublished },

      nextPublished
        ? "Course published successfully. It is now visible on Home."
        : "Course unpublished successfully. It is now hidden from Home.",

      // Preserve unsaved edits in other form fields.
      true
    );
  }


  // ==========================================================
  // 7. JSX — DISPLAY THE ADMINISTRATION PAGE
  // ==========================================================

  return (
    <main className="manage-dashboard">

      {/* ====================================================
          7.1 PAGE HEADER AND NAVIGATION
          ==================================================== */}

      <header className="manage-heading">
        <div>

          {/* Navigate back to the public course catalogue. */}
          <Link to="/" className="manage-back-link">
            ← Back to Home
          </Link>

          <p className="manage-eyebrow">
            THE CURIOUS MINDS ACADEMY / ADMINISTRATION
          </p>

          <p className="manage-subtitle">
            Edit existing courses and control which courses
            appear in the public catalogue.
          </p>

        </div>
      </header>


      {/* ====================================================
          7.2 COURSE STATISTICS
          ==================================================== */}

      <section className="manage-stats">

        <div className="manage-stat">
          <span>Total courses</span>
          <strong>{courses.length}</strong>
        </div>

        <div className="manage-stat">
          <span>Published</span>
          <strong>{publishedCount}</strong>
        </div>

        <div className="manage-stat">
          <span>Unpublished</span>
          <strong>{unpublishedCount}</strong>
        </div>

      </section>


      <div className="manage-layout">

        {/* ==================================================
            7.3 LEFT PANEL — COURSE SELECTION
            ================================================== */}

        <aside className="manage-panel manage-sidebar">

          <div className="manage-panel-heading">
            <h2>Course catalogue</h2>
            <p>Select one of your existing courses.</p>
          </div>

          {/* htmlFor connects the label to the dropdown. */}
          <label htmlFor="course-select">
            Select course
          </label>

          {/* Display every course retrieved from MongoDB. */}
          <select
            id="course-select"
            value={selectedId}
            onChange={selectCourse}
            disabled={loading || saving}
          >
            <option value="">
              -- Choose a course --
            </option>

            {/* map() creates one option for each course. */}
            {courses.map((course) => (
              <option
                key={course._id}
                value={course._id}
              >
                {course.title}

                {course.isPublished === false
                  ? " (Unpublished)"
                  : " (Published)"}
              </option>
            ))}

          </select>

          {/* Display this message while retrieving courses. */}
          {loading && <p>Loading courses...</p>}


          {/* Only display the preview and image library
              when a course has been selected. */}
          {selectedCourse && (
            <>

              {/* ============================================
                  7.4 CURRENT COURSE PREVIEW
                  ============================================ */}

              <div className="manage-preview">

                {/* Display the image if one has been selected.
                    Otherwise display a placeholder. */}
                {form.image ? (
                  <img
                    src={form.image}
                    alt={`Preview of ${form.title}`}
                  />
                ) : (
                  <div className="manage-image-placeholder">
                    No course image selected
                  </div>
                )}

                <div className="manage-preview-content">

                  {/* The preview automatically updates when
                      the corresponding form values change. */}
                  <h3>
                    {form.title || "Untitled course"}
                  </h3>

                  <p>
                    {form.category || "Uncategorised"}
                    {" · "}
                    {form.duration || 0} hours
                  </p>

                  {/* Apply different CSS classes depending
                      on the saved publication status. */}
                  <span
                    className={
                      isPublished
                        ? "manage-status published"
                        : "manage-status hidden"
                    }
                  >
                    {isPublished
                      ? "Published"
                      : "Unpublished"}
                  </span>

                </div>
              </div>


              {/* ============================================
                  7.5 COURSE IMAGE LIBRARY
                  ============================================ */}

              <div className="manage-image-picker">

                <h3>Course image</h3>

                <p>
                  Select an image from the existing library.
                </p>

                {/* Dropdown for selecting an existing image. */}
                <select
                  id="image"
                  name="image"
                  aria-label="Select course image"
                  value={form.image}
                  onChange={handleChange}
                  disabled={saving}
                >
                  <option value="">
                    -- No image --
                  </option>

                  {/* Preserve an existing image path even
                      if it is not in the current library. */}
                  {form.image &&
                    !imageFiles.includes(form.image) && (
                      <option value={form.image}>
                        Current image: {form.image}
                      </option>
                    )}

                  {/* Generate one dropdown option per image. */}
                  {imageFiles.map((path) => (
                    <option key={path} value={path}>
                      {getImageName(path)}
                    </option>
                  ))}

                </select>


                {/* Display image thumbnails when images exist. */}
                {imageFiles.length > 0 ? (

                  <div className="manage-image-grid">

                    {imageFiles.map((path) => (
                      <button
                        key={path}

                        // Prevent this button from submitting
                        // a form.
                        type="button"

                        disabled={saving}

                        // Highlight the selected image.
                        className={
                          form.image === path
                            ? "manage-image-option selected"
                            : "manage-image-option"
                        }

                        // Update only the image property.
                        // Preserve all other form values.
                        onClick={() =>
                          setForm((previous) => ({
                            ...previous,
                            image: path,
                          }))
                        }

                        title={getImageName(path)}
                        aria-label={`Select ${getImageName(path)}`}
                        aria-pressed={form.image === path}
                      >
                        <img src={path} alt="" />
                      </button>
                    ))}

                  </div>

                ) : (
                  <p className="manage-muted">
                    No images found in public/images.
                  </p>
                )}

              </div>
            </>
          )}

        </aside>


        {/* ==================================================
            7.6 RIGHT PANEL — COURSE EDITOR
            ================================================== */}

        <section className="manage-panel manage-editor">

          <div className="manage-panel-heading">

            <h2>Course information</h2>

            <p>
              Edit the selected course or change its
              publication status.
            </p>

          </div>


          {/* If no course is selected, display instructions.
              Otherwise display the editing form. */}
          {!selectedCourse ? (

            <div className="manage-empty">

              <div className="manage-empty-icon">
                ✎
              </div>

              <h3>No course selected</h3>

              <p>
                Choose a course from the catalogue to
                view and manage its details.
              </p>

            </div>

          ) : (

            // Submitting the form calls saveCourse().
            <form onSubmit={saveCourse}>


              {/* ============================================
                  7.7 ACTION BUTTONS
                  ============================================ */}

              <div
                className="manage-actions"
                style={{
                  marginBottom: "24px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >

                {/* Publication button.
                    This does not submit the editing form. */}
                <button
                  type="button"
                  className="manage-button-secondary"
                  onClick={togglePublication}
                  disabled={saving}

                  // Red styling for unpublishing.
                  // Green styling for publishing.
                  style={{
                    backgroundColor: isPublished
                      ? "#fff0f0"
                      : "#e9f7ef",

                    color: isPublished
                      ? "#a61b1b"
                      : "#176534",

                    border: isPublished
                      ? "1px solid #e5aaaa"
                      : "1px solid #9acdad",
                  }}
                >
                  {saving
                    ? "Updating..."
                    : isPublished
                      ? "Unpublish Course"
                      : "Publish Course"}
                </button>


                {/* Submit the form and save the course. */}
                <button
                  type="submit"
                  className="manage-button-primary"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>


              {/* ============================================
                  7.8 PUBLICATION STATUS
                  ============================================ */}

              <p
                style={{
                  marginBottom: "20px",
                  fontWeight: 600,
                  color: isPublished
                    ? "#176534"
                    : "#a61b1b",
                }}
              >
                Current status:{" "}

                {isPublished
                  ? "Published — visible on Home"
                  : "Unpublished — hidden from Home"}
              </p>


              {/* ============================================
                  7.9 API FEEDBACK
                  ============================================ */}

              {/* Only display feedback when a message exists. */}
              {message && (
                <p
                  role={messageType === "error" ? "alert" : "status"}
                  className={`manage-message ${messageType}`}
                  style={{ marginBottom: "20px" }}
                >
                  {message}
                </p>
              )}


              {/* ============================================
                  7.10 COURSE TITLE
                  ============================================ */}

              <div className="manage-field">

                <label htmlFor="title">
                  Course title
                </label>

                {/* This is a controlled React input.
                    Its displayed value comes from form.title.

                    When the user types, handleChange updates
                    the corresponding React state value. */}
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  disabled={saving}
                  required
                />

              </div>


              {/* ============================================
                  7.11 DURATION AND CATEGORY
                  ============================================ */}

              <div className="manage-field-row">

                <div className="manage-field">

                  <label htmlFor="duration">
                    Duration (hours)
                  </label>

                  {/* Only allow numeric input with
                      a minimum value of one hour. */}
                  <input
                    id="duration"
                    name="duration"
                    type="number"
                    min="1"
                    value={form.duration}
                    onChange={handleChange}
                    disabled={saving}
                    required
                  />

                </div>

                <div className="manage-field">

                  <label htmlFor="category">
                    Category
                  </label>

                  <input
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    disabled={saving}
                    required
                  />

                </div>

              </div>


              {/* ============================================
                  7.12 INSTRUCTOR
                  ============================================ */}

              <div className="manage-field">

                <label htmlFor="instructor">
                  Instructor
                </label>

                <input
                  id="instructor"
                  name="instructor"
                  value={form.instructor}
                  onChange={handleChange}
                  disabled={saving}
                  required
                />

              </div>


              {/* ============================================
                  7.13 SHORT DESCRIPTION
                  ============================================ */}

              <div className="manage-field">

                <label htmlFor="shortDescription">
                  Short description
                </label>

                {/* This description appears on the course
                    card displayed on the Home page. */}
                <textarea
                  id="shortDescription"
                  name="shortDescription"
                  rows={3}
                  value={form.shortDescription}
                  onChange={handleChange}
                  disabled={saving}
                />

              </div>


              {/* ============================================
                  7.14 FULL DESCRIPTION
                  ============================================ */}

              <div className="manage-field">

                <label htmlFor="description">
                  Full description
                </label>

                {/* This description appears on the individual
                    Course Details page. */}
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={form.description}
                  onChange={handleChange}
                  disabled={saving}
                  required
                />

              </div>


              {/* ============================================
                  7.15 COURSE MODULES
                  ============================================ */}

              <div className="manage-field">

                <label htmlFor="modules">
                  Course modules
                </label>

                {/* Modules are displayed as multiline text
                    while editing and converted into an array
                    before being sent to MongoDB. */}
                <textarea
                  id="modules"
                  name="modules"
                  rows={6}
                  value={form.modules}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Enter one module per line"
                />

                <small>
                  Enter each module or lesson on a separate line.
                </small>

              </div>

            </form>
          )}

        </section>

      </div>


      {/* ====================================================
          7.16 ERRORS WHEN NO COURSE IS SELECTED
          ==================================================== */}

      {/* For example, display an error if the initial
          GET request fails before any course is selected. */}
      {!selectedCourse && message && (
        <p
          role={messageType === "error" ? "alert" : "status"}
          className={`manage-message ${messageType}`}
        >
          {message}
        </p>
      )}

    </main>
  );
}