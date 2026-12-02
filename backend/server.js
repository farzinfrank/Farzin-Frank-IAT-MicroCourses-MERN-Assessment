// ============================================================
// THE CURIOUS MINDS ACADEMY - MICROCOURSES
// BACK-END WEB DEVELOPMENT ASSIGNMENT
// ============================================================
//
// This file implements the backend REST API.
//
// APPLICATION ARCHITECTURE:
//
// React Frontend
//       |
//       | HTTP / JSON
//       v
// Express REST API
//       |
//       | Mongoose
//       v
// MongoDB Atlas
//
// AVAILABLE ENDPOINTS:
//
// GET  /courses       Retrieve all courses.
// GET  /courses/:id   Retrieve one course.
// POST /courses       Create a new course.
// PUT  /courses/:id   Update an existing course.
// GET  /health        Check application health.
//
// Courses can be published or unpublished without deleting
// their information from the database.
//
// ============================================================


// ============================================================
// 1. IMPORT REQUIRED LIBRARIES
// ============================================================

// Express provides the web server, middleware and API routing.
import express from "express";

// CORS controls browser access to resources across origins.
import cors from "cors";

// Mongoose provides database connectivity, schemas,
// validation and MongoDB database operations.
import mongoose from "mongoose";

// dotenv loads configuration values from the .env file.
import { config } from "dotenv";


// ============================================================
// 2. APPLICATION CONFIGURATION
// ============================================================

// Load environment variables from the .env file.
config();

// Retrieve the MongoDB Atlas connection string.
//
// Keeping this value outside the source code prevents
// database credentials from being hard-coded.
const mongoUri = process.env.MONGODB_URI;

// Express listens for HTTP requests on port 3000.
const port = 3000;


// ============================================================
// 3. CREATE THE EXPRESS APPLICATION
// ============================================================

// Create an instance of the Express application.
const app = express();

// Enable Cross-Origin Resource Sharing (CORS).
//
// This permits direct browser requests from another origin.
//
// Our React development application normally uses the Vite
// proxy to forward /api requests to Express.
app.use(cors());

// Parse incoming JSON request bodies.
//
// For example, an incoming JSON request:
//
// { "isPublished": false }
//
// becomes a JavaScript object available through req.body.
app.use(express.json());


// ============================================================
// 4. DEFINE THE COURSE SCHEMA
// ============================================================

// A Mongoose schema defines the expected structure,
// data types and validation rules for course documents.
//
// MongoDB itself supports flexible document structures.
// Mongoose applies these rules at the application level.

const courseSchema = new mongoose.Schema(
  {
    // Course name.
    // Required text with leading and trailing spaces removed.
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Full course description displayed on the details page.
    description: {
      type: String,
      required: true,
    },

    // Optional summary displayed on the Home page course card.
    shortDescription: String,

    // Name of the course instructor.
    instructor: {
      type: String,
      required: true,
    },

    // Course duration measured in hours.
    // The minimum permitted duration is one hour.
    duration: {
      type: Number,
      required: true,
      min: 1,
    },

    // Course category, such as Web Development.
    category: {
      type: String,
      required: true,
    },

    // Path to the course image.
    //
    // Example: /images/python.jpg
    //
    // MongoDB stores the path, not the actual image file.
    image: String,

    // Array containing the individual course modules.
    //
    // Example:
    // ["Introduction", "Variables", "Functions"]
    modules: [String],

    // Controls whether the course appears on the Home page.
    //
    // true  = published
    // false = unpublished
    //
    // New courses are published by default.
    isPublished: {
      type: Boolean,
      default: true,
    },
  },

  {
    // Automatically maintain two additional date fields:
    //
    // createdAt - when the document was created.
    // updatedAt - when the document was last updated.
    timestamps: true,
  }
);


// ============================================================
// 5. CREATE THE MONGOOSE MODEL
// ============================================================

// A model provides the interface used to perform database
// operations against a MongoDB collection.
//
// By default, Mongoose converts the model name "Course"
// into the collection name "courses".
//
// The model provides methods such as:
//
// Course.find()
// Course.findById()
// Course.findByIdAndUpdate()

const Course = mongoose.model("Course", courseSchema);


// ============================================================
// 6. REQUEST VALIDATION HELPERS
// ============================================================

// Define the fields that clients are permitted to supply.
//
// Internal fields such as _id, createdAt, updatedAt and __v
// are deliberately excluded from this list.

const allowedFields = [
  "title",
  "description",
  "shortDescription",
  "instructor",
  "duration",
  "category",
  "image",
  "modules",
  "isPublished",
];


// Check that the request body is a JavaScript object.
//
// Reject null, arrays, strings and other invalid values.
function isValidBody(body) {
  return (
    body !== null &&
    typeof body === "object" &&
    !Array.isArray(body)
  );
}


// Copy only permitted course fields from the request body.
//
// This function is shared by the POST and PUT endpoints.
function getCourseFields(body) {
  const fields = {};

  // Loop through every permitted field name.
  for (const field of allowedFields) {

    // Check whether the field exists in the request body.
    //
    // This also recognises values such as false and zero.
    if (Object.prototype.hasOwnProperty.call(body, field)) {

      // Copy the permitted field into the new object.
      fields[field] = body[field];
    }
  }

  return fields;
}


// Check whether publication status is valid.
//
// If isPublished is not supplied, no validation is required.
//
// If it is supplied, it must contain a Boolean value.
function isValidPublication(fields) {
  return (
    !Object.prototype.hasOwnProperty.call(
      fields,
      "isPublished"
    ) ||
    typeof fields.isPublished === "boolean"
  );
}


// ============================================================
// 7. GET ALL COURSES
// ============================================================
//
// HTTP method: GET
// Endpoint: /courses
//
// Retrieves both published and unpublished courses.
//
// HomePage.jsx filters out unpublished courses.
// ManageCourses.jsx displays the complete catalogue.
//
// ============================================================

app.get("/courses", async (req, res) => {
  try {

    // Retrieve every document from the courses collection.
    //
    // sort({ title: 1 }) sorts the results alphabetically.
    //
    // await waits for the database operation to complete
    // without blocking the entire Node.js event loop.
    const courses = await Course.find().sort({ title: 1 });

    // Return the course array as JSON.
    // HTTP 200 means the request succeeded.
    return res.status(200).json(courses);

  } catch (error) {

    // Record technical information in the server terminal.
    console.error("Error retrieving courses:", error);

    // Return a general error message to the frontend.
    // HTTP 500 means an unexpected server error occurred.
    return res.status(500).json({
      error: "Unable to retrieve courses",
    });
  }
});


// ============================================================
// 8. GET ONE PARTICULAR COURSE
// ============================================================
//
// HTTP method: GET
// Endpoint: /courses/:id
//
// The :id section is a route parameter containing
// the unique MongoDB document identifier.
//
// ============================================================

app.get("/courses/:id", async (req, res) => {
  try {

    // Extract the ID from the URL using object destructuring.
    const { id } = req.params;

    // Validate the standard MongoDB ObjectId format.
    //
    // A hexadecimal ObjectId string contains 24 characters.
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        error: "Invalid course ID",
      });
    }

    // Retrieve the document with the specified ID.
    const course = await Course.findById(id);

    // findById returns null if no matching document exists.
    if (!course) {
      return res.status(404).json({
        error: "Course not found",
      });
    }

    // Return the requested course as JSON.
    return res.status(200).json(course);

  } catch (error) {

    console.error("Error retrieving course:", error);

    return res.status(500).json({
      error: "Unable to retrieve course",
    });
  }
});


// ============================================================
// 9. CREATE A NEW COURSE
// ============================================================
//
// HTTP method: POST
// Endpoint: /courses
//
// The client supplies the new course information as JSON.
//
// Express validates the request and Mongoose saves
// the new document to MongoDB Atlas.
//
// ============================================================

app.post("/courses", async (req, res) => {
  try {

    // Confirm that the request body is a valid object.
    if (!isValidBody(req.body)) {
      return res.status(400).json({
        error: "Request body must be a JSON object",
      });
    }

    // Extract only the permitted course fields.
    const fields = getCourseFields(req.body);

    // Validate publication status if it was supplied.
    if (!isValidPublication(fields)) {
      return res.status(400).json({
        error: "isPublished must be true or false",
      });
    }

    // Create a new Mongoose document in JavaScript memory.
    //
    // Mongoose normally generates the document's _id
    // when the new model instance is created.
    const course = new Course(fields);

    // Validate the document and insert it into MongoDB.
    //
    // The document is not permanently stored until
    // this database operation succeeds.
    const savedCourse = await course.save();

    // HTTP 201 means a new resource was created.
    return res.status(201).json(savedCourse);

  } catch (error) {

    // ValidationError means a schema rule was violated.
    //
    // CastError means a value could not be converted
    // into its expected data type.
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({
        error: "Invalid course data",
        details: error.message,
      });
    }

    // Handle unexpected database or application errors.
    console.error("Error creating course:", error);

    return res.status(500).json({
      error: "Unable to create course",
    });
  }
});


// ============================================================
// 10. UPDATE AN EXISTING COURSE
// ============================================================
//
// HTTP method: PUT
// Endpoint: /courses/:id
//
// This endpoint supports:
//
// 1. Editing existing course information.
// 2. Publishing a course.
// 3. Unpublishing a course.
//
// Only the fields supplied in the request are updated.
//
// ============================================================

app.put("/courses/:id", async (req, res) => {
  try {

    // --------------------------------------------------------
    // STEP 1: VALIDATE THE COURSE ID
    // --------------------------------------------------------

    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        error: "Invalid course ID",
      });
    }


    // --------------------------------------------------------
    // STEP 2: VALIDATE THE REQUEST BODY
    // --------------------------------------------------------

    if (!isValidBody(req.body)) {
      return res.status(400).json({
        error: "Request body must be a JSON object",
      });
    }


    // --------------------------------------------------------
    // STEP 3: EXTRACT PERMITTED FIELDS
    // --------------------------------------------------------

    // Prevent clients from modifying internal database fields.
    const updates = getCourseFields(req.body);

    // Object.keys returns an array containing the field names.
    //
    // A length of zero means there is nothing to update.
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid course fields supplied",
      });
    }


    // --------------------------------------------------------
    // STEP 4: VALIDATE PUBLICATION STATUS
    // --------------------------------------------------------

    // Boolean false is different from the string "false".
    if (!isValidPublication(updates)) {
      return res.status(400).json({
        error: "isPublished must be true or false",
      });
    }


    // --------------------------------------------------------
    // STEP 5: UPDATE THE DATABASE DOCUMENT
    // --------------------------------------------------------

    const updatedCourse = await Course.findByIdAndUpdate(

      // Identify the MongoDB document to update.
      id,

      {
        // $set changes only the specified fields.
        //
        // All other existing fields remain unchanged.
        $set: updates,
      },

      {
        // Return the updated document rather than
        // the original document.
        new: true,

        // Apply Mongoose validation to the updated fields.
        runValidators: true,
      }
    );


    // --------------------------------------------------------
    // STEP 6: CHECK WHETHER THE COURSE EXISTS
    // --------------------------------------------------------

    // If no matching document exists, Mongoose returns null.
    if (!updatedCourse) {
      return res.status(404).json({
        error: "Course not found",
      });
    }


    // --------------------------------------------------------
    // STEP 7: RETURN THE UPDATED COURSE
    // --------------------------------------------------------

    // React uses the returned document to refresh the form,
    // catalogue, publication status and dashboard counters.
    return res.status(200).json(updatedCourse);

  } catch (error) {

    // Return HTTP 400 when the supplied data is invalid.
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({
        error: "Invalid course data",
        details: error.message,
      });
    }

    // Handle unexpected server or database errors.
    console.error("Error updating course:", error);

    return res.status(500).json({
      error: "Unable to update course",
    });
  }
});


// ============================================================
// 11. APPLICATION HEALTH CHECK
// ============================================================
//
// HTTP method: GET
// Endpoint: /health
//
// Reports whether Mongoose currently considers its
// MongoDB connection established.
//
// ============================================================

app.get("/health", (req, res) => {

  // Mongoose connection states:
  //
  // 0 = disconnected
  // 1 = connected
  // 2 = connecting
  // 3 = disconnecting
  const mongoReady = mongoose.connection.readyState === 1;

  // Return HTTP 200 when connected.
  // Return HTTP 503 when unavailable.
  return res.status(mongoReady ? 200 : 503).json({
    status: mongoReady ? "healthy" : "unavailable",
    mongoReady,
  });
});


// ============================================================
// 12. CONNECT TO MONGODB AND START EXPRESS
// ============================================================

// Connect to MongoDB before accepting HTTP requests.
//
// This prevents Express from starting before its initial
// database connection has been established.

async function startServer() {
  try {

    // Confirm that the connection string has been configured.
    if (!mongoUri) {
      throw new Error("MONGODB_URI is not configured");
    }

    // Establish the MongoDB Atlas connection.
    await mongoose.connect(mongoUri, {

      // Allow up to 12 seconds to select an available
      // MongoDB database server.
      serverSelectionTimeoutMS: 12000,
    });

    console.log("Connected to MongoDB successfully");

    // Start the Express HTTP server.
    const server = app.listen(port, () => {

      console.log(`Server is running on port ${port}`);

      console.log(
        `Courses API: http://localhost:${port}/courses`
      );

      console.log(
        `Health check: http://localhost:${port}/health`
      );
    });

    // Handle server startup errors, such as port 3000
    // already being used by another application.
    server.on("error", (error) => {
      console.error(
        "Unable to start HTTP server:",
        error.code || error.name
      );

      process.exit(1);
    });

  } catch (error) {

    // Report the error type without printing the connection
    // string or database credentials.
    console.error(
      "Unable to start the application:",
      error.name
    );

    console.error(
      "Check the MongoDB connection and .env settings."
    );

    // Exit code 1 indicates an unsuccessful application startup.
    process.exit(1);
  }
}


// ============================================================
// 13. START THE APPLICATION
// ============================================================

// Execute the startup function.
startServer();


// ============================================================
// END OF BACKEND APPLICATION
// ============================================================