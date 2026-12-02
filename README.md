# The Curious Minds Academy – MicroCourses

## IATD Web Development (Back-End) Assessment

**Student:** Farzin Frank  
**Institution:** Institute of Applied Technology – Digital, TAFE NSW  
**Course:** Web Development (Back-End)  
**Application:** The Curious Minds Academy – MicroCourses  
**Architecture:** MERN Stack  
**Database:** MongoDB Atlas  
**Version:** 1.0.0  
**Submission:** December 2026  

---

## Project Overview

---

## Table of Contents

1. Project Overview
2. Project Objectives
3. Development Journey
4. Final Architecture
5. Technologies Used
6. Project Directory Structure
7. Application Components
8. Database Design
9. MongoDB Atlas Migration
10. Environment Configuration
11. Installation and Startup
12. REST API Documentation
13. Data Validation and Error Handling
14. Application Testing
15. Responsive Web Design
16. Security Considerations
17. Scalability and Non-Functional Requirements
18. Build and Deployment
19. Current Limitations
20. Future Enhancements
21. Conclusion

---

## 1. Project Overview

The Curious Minds Academy – MicroCourses is a full-stack web application developed as part of the IATD Web Development (Back-End) assessment.

The application provides an online catalogue of short educational courses covering areas such as:

- Web Development
- Artificial Intelligence
- Data Analytics
- Cybersecurity
- Cloud Computing
- Database Development
- Programming

Users can browse available courses, view detailed course information and express interest in enrolling.

An administration interface allows course information to be maintained and courses to be published or unpublished without permanently deleting their records.

The application demonstrates the integration of a React frontend, a Node.js and Express backend, RESTful HTTP communication and a cloud-hosted MongoDB database.

---

## 2. Project Objectives

The main objectives of the project are to demonstrate:

- Frontend development using React.
- Backend development using Node.js and Express.
- REST API design and implementation.
- HTTP request and response handling.
- JSON data exchange.
- Asynchronous JavaScript programming.
- NoSQL database modelling.
- Database connectivity using Mongoose.
- MongoDB Atlas cloud database integration.
- Database migration from a local environment to the cloud.
- Creation, retrieval and modification of database documents.
- Server-side data validation.
- Error handling and application health monitoring.
- Responsive user interface development.
- Environment-based configuration.
- Dependency management using npm.
- Consideration of security, scalability, caching and availability.

---

## 3. Development Journey

The application was developed incrementally through several stages.

The original development environment was more extensive than the final assessment submission. It included a locally hosted MongoDB database, Redis caching, NGINX reverse proxy and load balancing, multiple Express backend instances and Docker containerisation.

These technologies were explored to develop a practical understanding of backend architecture, infrastructure and non-functional requirements.

### 3.1 Stage One – React Frontend

The initial application was developed using React and Vite.

Course information was originally stored in a static JavaScript file.

This stage established:

- React components.
- Component properties.
- React Hooks.
- State management.
- Client-side routing.
- Course cards.
- Course details.
- Responsive CSS layouts.

### 3.2 Stage Two – Express Backend

A Node.js and Express backend was introduced to separate the frontend from the application logic and database operations.

REST API endpoints were developed to retrieve, create and update course information.

The React frontend was modified to retrieve its information through HTTP requests instead of relying directly on static JavaScript data.

### 3.3 Stage Three – Local MongoDB

A locally installed MongoDB database was introduced to provide persistent storage.

Mongoose was used to define the course schema, validate information and perform database operations.

This allowed course information to remain available after the application was restarted.

### 3.4 Stage Four – Redis Caching

Redis was explored and implemented in the earlier development environment as an in-memory caching solution.

The purpose of caching was to reduce repeated database queries and improve response times for frequently requested information.

This stage provided practical exposure to:

- In-memory data storage.
- Cache hits and cache misses.
- Reducing database workload.
- Cache invalidation considerations.
- Application performance optimisation.

Redis is not required by the final assessment application.

### 3.5 Stage Five – NGINX and Load Balancing

NGINX was introduced into the earlier development architecture as a reverse proxy and load balancer.

Multiple Express backend instances were used to explore distributing incoming requests between application servers.

This provided practical exposure to:

- Reverse proxy architecture.
- Horizontal scaling.
- Request distribution.
- Multiple backend instances.
- Application availability.
- Separation of infrastructure and application services.

NGINX and multiple backend instances are not required by the final assessment application.

### 3.6 Stage Six – Docker Containerisation

Docker and Docker Compose were used in an earlier version of the project to run application components within containers.

The containerised environment included frontend, backend, database, caching and reverse proxy services.

This stage provided practical experience with:

- Docker images.
- Docker containers.
- Docker Compose.
- Container networking.
- Persistent database volumes.
- Service configuration.
- Starting and stopping multi-service applications.

The earlier containerised environment was retained separately for future development and experimentation.

### 3.7 Stage Seven – MongoDB Atlas Migration

The course database was migrated from the local MongoDB installation to MongoDB Atlas.

MongoDB Database Tools were used to export and restore the existing database.

The Express backend was then configured to connect directly to MongoDB Atlas using an environment variable.

This removed the requirement for a locally installed MongoDB database.

### 3.8 Stage Eight – Final Assessment Simplification

The final assessment version was deliberately simplified to focus on the core application requirements.

The original development environment remains separate from the assessment submission.

| Technology | Earlier development | Final submission |
|---|---|---|
| React | Yes | Yes |
| Vite | Yes | Yes |
| Node.js | Yes | Yes |
| Express | Yes | Yes |
| Mongoose | Yes | Yes |
| Local MongoDB | Yes | No |
| MongoDB Atlas | Introduced later | Yes |
| Redis | Yes | No |
| NGINX | Yes | No |
| Multiple backend instances | Yes | No |
| Docker | Yes | No |
| Docker Compose | Yes | No |

The final submission is a minimal working MERN application.

It does not require Docker, Redis, NGINX or a locally installed MongoDB database.

This decision reduces infrastructure dependencies, simplifies installation and makes the application easier to demonstrate, understand, maintain and assess.

The exclusion of these technologies does not prevent them from being reintroduced if future performance, scalability or deployment requirements justify their use.

---

## 4. Final Architecture

The final application consists of three main logical layers.

### 4.1 Presentation Layer

React provides the user interface.

It displays course information, collects user input, manages frontend state and communicates with the backend.

### 4.2 Application Layer

Node.js and Express provide the backend application.

Express receives HTTP requests, validates incoming information, performs application logic and returns JSON responses.

### 4.3 Data Layer

MongoDB Atlas provides persistent cloud-based data storage.

Mongoose acts as the interface between the Express application and MongoDB.

### 4.4 Architecture Diagram

```text
                 USER
                   |
                   v
          +------------------+
          |   Web Browser    |
          +------------------+
                   |
                   v
          +------------------+
          | React Frontend   |
          | Vite: Port 5173  |
          +------------------+
                   |
              HTTP / JSON
                   |
                   v
          +------------------+
          | Vite Dev Proxy   |
          | /api -> Backend  |
          +------------------+
                   |
                   v
          +------------------+
          | Express REST API |
          | Node.js          |
          | Port 3000        |
          +------------------+
                   |
                   v
          +------------------+
          | Mongoose         |
          | Schema / Model   |
          | Validation       |
          +------------------+
                   |
            Database Connection
                   |
                   v
          +------------------+
          | MongoDB Atlas    |
          | course_explorer  |
          | courses          |
          +------------------+
```

### 4.5 Communication Between Components

| Source | Destination | Communication |
|---|---|---|
| User | React | Browser events |
| React | Express | HTTP requests and JSON |
| Vite proxy | Express | Forwarded HTTP requests |
| Express | Mongoose | JavaScript method calls |
| Mongoose | MongoDB Atlas | MongoDB database protocol over an encrypted connection |
| Express | React | HTTP responses and JSON |

---

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend and backend programming |
| React 18 | Component-based user interface |
| React Router | Client-side navigation |
| Vite 5 | Development server and frontend build |
| Node.js | Server-side JavaScript runtime |
| Express 4 | Web server and REST API |
| Mongoose 8 | MongoDB object data modelling |
| MongoDB Atlas | Cloud-hosted NoSQL database |
| dotenv | Environment configuration |
| CORS | Cross-origin browser access configuration |
| npm | Package and dependency management |
| MongoDB Database Tools | Database backup and migration |
| mongosh | MongoDB command-line interaction |
| PowerShell | Application startup and API testing |
| Visual Studio Code | Development environment |

The final application does not depend on Bootstrap, Redis, NGINX or Docker.

---

## 6. Project Directory Structure

```text
Farzin_Frank_Web_Dev_Back_End_Assignment/
|
|-- backend/
|   |-- server.js
|   |-- seedCourses.js
|
|-- public/
|   |-- images/
|       |-- ai.jpg
|       |-- analytics.jpg
|       |-- api.jpg
|       |-- backend.jpg
|       |-- cloud.jpg
|       |-- cybersecurity.jpg
|       |-- database.jpg
|       |-- front-end.png
|       |-- javascript.jpeg
|       |-- mern.jpg
|       |-- python.jpg
|       |-- webdev.jpg
|
|-- src/
|   |-- components/
|   |   |-- HomePage.jsx
|   |   |-- CourseCard.jsx
|   |   |-- CourseDetails.jsx
|   |   |-- ManageCourses.jsx
|   |
|   |-- data/
|   |   |-- courses.js
|   |
|   |-- App.jsx
|   |-- App.css
|   |-- main.jsx
|
|-- .env.example
|-- .gitignore
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- README.md
```

The following files and directories are generated or configured locally and are not required in the source submission:

```text
.env
node_modules/
dist/
```

The `.env` file contains sensitive configuration and must be created separately.

The `node_modules` directory is generated by npm install.

The `dist` directory is generated by npm run build.

### 6.1 File Responsibilities

| File | Responsibility |
|---|---|
| index.html | Main HTML document |
| main.jsx | React application entry point |
| App.jsx | Application routing |
| App.css | Central application stylesheet |
| HomePage.jsx | Retrieves and displays published courses |
| CourseCard.jsx | Reusable course card component |
| CourseDetails.jsx | Displays individual course information |
| ManageCourses.jsx | Course administration interface |
| server.js | Express backend, REST API and database connectivity |
| courses.js | Original static course data |
| seedCourses.js | Optional database initialisation script |
| vite.config.js | Vite configuration and development proxy |
| package.json | Dependencies and npm scripts |
| package-lock.json | Dependency version locking |
| .env.example | Environment configuration template |
| .gitignore | Files excluded from version control |
| README.md | Project documentation |

The static course data and seeding script are retained for reference and potential database initialisation. They are not required during normal application operation.

---

## 7. Application Components

### 7.1 Frontend Component Hierarchy

```text
index.html
    |
    +-- main.jsx
          |
          +-- App.jsx
                |
                +-- HomePage.jsx
                |     |
                |     +-- CourseCard.jsx
                |
                +-- CourseDetails.jsx
                |
                +-- ManageCourses.jsx
```

The central stylesheet, App.css, is imported through main.jsx.

### 7.2 Application Routes

| Route | Component | Purpose |
|---|---|---|
| / | HomePage | Published course catalogue |
| /courses/:id | CourseDetails | Individual course details |
| /manage-courses | ManageCourses | Course administration |

### 7.3 React Hooks

The application uses React Hooks to manage component behaviour.

| Hook | Purpose |
|---|---|
| useState | Stores courses, form values, loading states and errors |
| useEffect | Retrieves data when components load or dependencies change |
| useParams | Retrieves the course identifier from the URL |

### 7.4 Course Administration

The administration interface supports:

- Viewing all course records.
- Selecting an existing course.
- Editing course information.
- Changing course images.
- Updating course modules.
- Publishing courses.
- Unpublishing courses.
- Displaying publication statistics.
- Displaying successful and unsuccessful API operations.

Course creation is supported through the backend POST endpoint.

### 7.5 Publication Management

Each course contains an isPublished Boolean field.

```javascript
isPublished: true
```

The course is displayed in the public course catalogue.

```javascript
isPublished: false
```

The course is excluded from the public catalogue but remains available in the administration interface and database.

This provides a non-destructive alternative to permanent deletion.

---

## 8. Database Design

### 8.1 Database Information

| Property | Value |
|---|---|
| Database platform | MongoDB Atlas |
| Database name | course_explorer |
| Collection | courses |
| Database model | Document-oriented NoSQL |
| Data access library | Mongoose |
| Primary document identifier | _id |

### 8.2 Course Schema

| Field | Data type | Description |
|---|---|---|
| _id | ObjectId | Unique document identifier |
| title | String | Course title |
| description | String | Full course description |
| shortDescription | String | Course summary |
| instructor | String | Instructor name |
| duration | Number | Course duration in hours |
| category | String | Course category |
| image | String | Image file path |
| modules | Array of Strings | Course modules |
| isPublished | Boolean | Publication status |
| createdAt | Date | Document creation timestamp |
| updatedAt | Date | Document modification timestamp |
| __v | Number | Mongoose document version field |

### 8.3 Example Course Document

```json
{
  "title": "REST API Development",
  "description": "Learn to design, develop and test REST APIs using Node.js and Express.",
  "shortDescription": "Build REST APIs using Node.js and Express.",
  "instructor": "MicroCourses Instructor",
  "duration": 20,
  "category": "Web Development",
  "image": "/images/api.jpg",
  "modules": [
    "Introduction to REST APIs",
    "HTTP Methods and Status Codes",
    "Express Routing",
    "JSON Request and Response Handling",
    "API Testing with Postman"
  ],
  "isPublished": true
}
```

MongoDB stores each course as a document rather than a relational database row.

The modules field demonstrates how related values can be embedded within a MongoDB document.

Mongoose provides application-level schema validation while MongoDB provides persistent document storage.

---

## 9. MongoDB Atlas Migration

### 9.1 Migration Objective

The objective was to migrate the existing course database from a local MongoDB installation to MongoDB Atlas without losing existing course records.

### 9.2 Original Database

```text
mongodb://127.0.0.1:27017/course_explorer
```

### 9.3 Destination Database

```text
MongoDB Atlas
    |
    +-- course_explorer
          |
          +-- courses
```

### 9.4 Database Backup

The MongoDB Database Tools were installed on Windows.

The mongodump utility was used to create a backup of the local database.

```powershell
mongodump --uri="mongodb://127.0.0.1:27017/" --db=course_explorer --out="C:\Tools\MongoDB\backup"
```

### 9.5 Database Restoration

The mongorestore utility was used to restore the database into MongoDB Atlas.

```powershell
mongorestore --uri="mongodb+srv://USERNAME:PASSWORD@CLUSTER/" --nsInclude="course_explorer.*" "C:\Tools\MongoDB\backup"
```

Actual database credentials are intentionally excluded from this documentation.

### 9.6 Migration Verification

The migration was verified by comparing collection document counts between the source and destination databases.

| Collection | Local database | Atlas after migration |
|---|---:|---:|
| courses | 10 | 10 |
| categories | 0 | 0 |
| expenses | 0 | 0 |
| students | 0 | 0 |
| Total documents | 10 | 10 |

The migration completed with ten successfully restored documents and no failed documents.

The empty collections originated from the earlier development environment and are not used by the final application.

### 9.7 Application Connectivity

Following migration, the Express application was configured to use the Atlas connection string.

The following operations were successfully tested during development:

- MongoDB Atlas connection.
- Database health check.
- Retrieval of course records.
- Retrieval of an individual course.
- Modification of course publication status.
- Creation of a new course through the REST API.

An additional REST API Development course was created during POST endpoint testing.

At that testing checkpoint, the database contained eleven course records.

---

## 10. Environment Configuration

The application uses environment variables to separate sensitive configuration from application source code.

### 10.1 Create the Environment File

From the project root directory:

```powershell
Copy-Item .env.example .env
```

Open the newly created .env file.

Replace the placeholders with the appropriate MongoDB Atlas connection details.

```ini
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER/course_explorer
```

### 10.2 MongoDB Atlas Requirements

The following Atlas configuration is required:

- An available MongoDB Atlas cluster.
- A valid database user.
- Appropriate database permissions.
- An authorised client IP address.
- A valid MongoDB connection string.

The application database user should have only the permissions required for its database operations.

Database administration credentials should not be used by the application.

### 10.3 Configuration Loading

The backend uses dotenv to load the environment configuration.

```javascript
import { config } from "dotenv";

config();

const mongoUri = process.env.MONGODB_URI;
```

This allows the database connection to be changed without modifying the backend source code.

The actual .env file must not be committed to version control or included in a publicly accessible submission.

---

## 11. Installation and Startup

### 11.1 Prerequisites

The following software and services are required:

- Node.js.
- npm.
- A modern web browser.
- Internet connectivity.
- Access to the configured MongoDB Atlas database.

The application was developed using Node.js 24.22.1 and npm 11.19.1.

Visual Studio Code, PowerShell and MongoDB Shell were used during development and testing.

Docker, Redis, NGINX and a local MongoDB installation are not required.

### 11.2 Open the Project Directory

Open a PowerShell terminal in the project root directory.

For example:

```powershell
cd "C:\Users\farzi\Documents\Study\Farzin_Frank_Web_Dev_Back_End_Assignment"
```

On another computer, use the location where the project has been extracted.

### 11.3 Install Dependencies

```powershell
npm install
```

Alternatively, use the existing package-lock.json to perform a reproducible installation:

```powershell
npm ci
```

Only one of these commands is required.

### 11.4 Configure MongoDB Atlas

Create and configure the .env file as described in Section 10.

Ensure the current client IP address is authorised in MongoDB Atlas.

### 11.5 Start the Backend

In the first terminal:

```powershell
npm start
```

This executes:

```powershell
node backend/server.js
```

Expected output:

```text
Connected to MongoDB successfully
Server is running on port 3000
Courses API: http://localhost:3000/courses
Health check: http://localhost:3000/health
```

The Express backend must remain running.

### 11.6 Start the Frontend

Open a second terminal in the same project directory.

```powershell
npm run dev
```

Vite starts the React development server.

Open the following address in a browser:

```text
http://localhost:5173
```

### 11.7 Application URLs

| Service | URL |
|---|---|
| Course catalogue | http://localhost:5173/ |
| Course administration | http://localhost:5173/manage-courses |
| Express API | http://localhost:3000/courses |
| Backend health check | http://localhost:3000/health |

### 11.8 Stop the Application

Press Ctrl+C in each terminal to stop the frontend and backend servers.

The course information remains stored in MongoDB Atlas.

---

## 12. REST API Documentation

The backend provides HTTP endpoints for accessing and modifying course information.

### 12.1 Available Endpoints

| HTTP method | Endpoint | Description |
|---|---|---|
| GET | /courses | Retrieve all courses |
| GET | /courses/:id | Retrieve an individual course |
| POST | /courses | Create a new course |
| PUT | /courses/:id | Update an existing course |
| GET | /health | Retrieve application health status |

### 12.2 GET – Retrieve All Courses

```http
GET /courses
```

The endpoint retrieves all course documents and sorts them alphabetically by title.

Mongoose operation:

```javascript
Course.find().sort({ title: 1 });
```

Successful response:

```text
HTTP 200 OK
```

### 12.3 GET – Retrieve an Individual Course

```http
GET /courses/:id
```

The course identifier is extracted from the URL.

Mongoose operation:

```javascript
Course.findById(id);
```

Possible responses:

- 200 – Course found.
- 400 – Invalid course identifier.
- 404 – Course not found.
- 500 – Unexpected server error.

### 12.4 POST – Create a Course

```http
POST /courses
Content-Type: application/json
```

The client supplies course information in the request body.

The backend validates the information and creates a new MongoDB document.

Mongoose operation:

```javascript
const course = new Course(fields);
const savedCourse = await course.save();
```

Successful response:

```text
HTTP 201 Created
```

### 12.5 PUT – Update a Course

```http
PUT /courses/:id
Content-Type: application/json
```

Example request:

```json
{
  "duration": 45,
  "isPublished": true
}
```

Mongoose operation:

```javascript
Course.findByIdAndUpdate(
  id,
  { $set: updates },
  {
    new: true,
    runValidators: true
  }
);
```

Only permitted fields supplied by the client are modified.

The updated document is returned to the frontend.

The application uses PUT for partial updates. PATCH would be another conventional REST design choice for this behaviour.

### 12.6 Publication Status Update

To unpublish a course:

```json
{
  "isPublished": false
}
```

To publish a course:

```json
{
  "isPublished": true
}
```

No course information is permanently deleted.

### 12.7 Health Check

```http
GET /health
```

Example successful response:

```json
{
  "status": "healthy",
  "mongoReady": true
}
```

The health endpoint reports the current Mongoose database connection state.

It returns HTTP 503 when Mongoose does not report an established connection.

### 12.8 CRUD Implementation

| Operation | Implementation |
|---|---|
| Create | POST |
| Read | GET |
| Update | PUT |
| Delete | Not implemented |

The application uses publication status as a non-destructive alternative to deletion.

---

## 13. Data Validation and Error Handling

The backend uses Mongoose schema validation and Express request validation.

Examples include:

- Mandatory course title.
- Mandatory course description.
- Mandatory instructor.
- Mandatory category.
- Minimum duration of one hour.
- Valid MongoDB ObjectId.
- Boolean publication status.
- Permitted fields for creation and modification.

Internal database fields are excluded from client-controlled updates.

Asynchronous database operations are enclosed in try/catch blocks.

This allows unexpected database errors to be handled without exposing unnecessary technical information to the frontend.

### 13.1 HTTP Status Codes

| Status code | Meaning |
|---|---|
| 200 | Successful retrieval or update |
| 201 | Resource created |
| 400 | Invalid request |
| 404 | Resource not found |
| 500 | Internal server error |
| 503 | Service unavailable |

### 13.2 Asynchronous Programming

The backend uses async and await for database operations.

```javascript
const courses = await Course.find();
```

The await keyword suspends execution of the current asynchronous function until the database operation completes.

It does not block the entire Node.js event loop.

This allows Node.js to continue processing other work while waiting for database operations.

---

## 14. Application Testing

The application was tested incrementally throughout development.

The following commands can be used to reproduce the backend tests.

### 14.1 Health Check

```powershell
Invoke-RestMethod http://localhost:3000/health
```

Expected result:

```text
status   mongoReady
------   ----------
healthy  True
```

### 14.2 Retrieve All Courses

```powershell
$courses = Invoke-RestMethod http://localhost:3000/courses
```

Display selected fields:

```powershell
$courses | Select-Object title, duration, isPublished
```

Count the course records:

```powershell
$courses.Count
```

### 14.3 Retrieve an Individual Course

```powershell
$id = $courses[0]._id
```

```powershell
Invoke-RestMethod "http://localhost:3000/courses/$id"
```

### 14.4 Update Publication Status

Select an existing course:

```powershell
$course = $courses | Where-Object {
    $_.title -eq "Database Design and SQL"
}
```

Publish the course:

```powershell
Invoke-RestMethod `
    -Uri "http://localhost:3000/courses/$($course._id)" `
    -Method Put `
    -ContentType "application/json" `
    -Body '{"isPublished":true}'
```

This test modifies an existing database document.

### 14.5 Create a Course

Example POST test:

```powershell
$newCourse = @{
    title = "REST API Development"
    description = "Learn to develop REST APIs."
    shortDescription = "Build REST APIs."
    instructor = "MicroCourses Instructor"
    duration = 20
    category = "Web Development"
    image = "/images/api.jpg"
    modules = @(
        "HTTP Methods",
        "Express Routing",
        "JSON",
        "API Testing"
    )
    isPublished = $true
} | ConvertTo-Json
```

```powershell
Invoke-RestMethod `
    -Uri "http://localhost:3000/courses" `
    -Method Post `
    -ContentType "application/json" `
    -Body $newCourse
```

This test has already been performed during development.

Do not repeat it against the populated assessment database unless another course is intentionally required, as duplicate records may be created.

### 14.6 Invalid Identifier Test

```powershell
Invoke-RestMethod http://localhost:3000/courses/invalid-id
```

Expected result:

```text
HTTP 400 Bad Request
```

### 14.7 Frontend Functional Testing

The following checks form the final browser acceptance test:

| Test | Expected result |
|---|---|
| Open Home page | Published courses displayed |
| Select View Details | Correct course information displayed |
| Open Manage Courses | Administration interface displayed |
| Select a course | Existing information loaded |
| Modify course information | Changes saved to MongoDB Atlas |
| Change course image | Selected image displayed |
| Unpublish course | Course removed from public catalogue |
| Publish course | Course returned to public catalogue |
| Restart backend | Previously saved information retained |
| Resize browser | Responsive layout applied |
| Build frontend | Compilation completes successfully |

Database migration, Atlas connectivity, GET, POST and PUT operations were verified during development.

Frontend builds also completed successfully during earlier development checkpoints.

The final revised source code requires a complete regression test before submission.

---

## 15. Responsive Web Design

The application uses standard CSS rather than an external styling framework.

CSS Grid and Flexbox are used to create responsive layouts.

### 15.1 Course Catalogue

| Screen width | Number of course columns |
|---|---:|
| Below 600 pixels | 1 |
| 600 to below 1000 pixels | 2 |
| 1000 pixels and above | 3 |

### 15.2 Administration Dashboard

The administration interface uses a two-column layout on larger screens.

On smaller screens, the panels are displayed vertically.

Form fields, image thumbnails and action buttons are also adjusted using CSS media queries.

All application styles are maintained in the central App.css file.

---

## 16. Security Considerations

The following security measures are incorporated into the application:

| Security measure | Purpose |
|---|---|
| Environment variables | Avoid hard-coded database credentials |
| .gitignore | Exclude sensitive configuration |
| Atlas database user | Control database access |
| Atlas network access rules | Restrict permitted database connections |
| Encrypted Atlas connection | Protect database communication in transit |
| Mongoose schema validation | Validate course information |
| Field allowlisting | Restrict client-controlled database fields |
| ObjectId validation | Reject invalid document identifiers |
| Error handling | Avoid unnecessary technical details in client responses |

The application uses a dedicated Atlas database user with permissions scoped to the course_explorer database.

The application does not require an Atlas administrative account during normal operation.

The application is intended as an educational assessment rather than a publicly deployed production system.

Authentication and role-based access control have not been implemented. The Manage Courses interface and modification endpoints must therefore not be exposed publicly without additional security controls.

CORS is currently enabled without origin restrictions. This would also require review before a production deployment.

---

## 17. Scalability and Non-Functional Requirements

The earlier development environment explored several non-functional requirements.

### 17.1 Performance

Redis caching was explored as a method of reducing repeated database queries.

The final application communicates directly with MongoDB Atlas because the course catalogue is small and does not currently require a separate caching service.

### 17.2 Scalability

Multiple Express backend instances and load balancing were explored in the earlier development environment.

The final application uses a single Express backend instance.

Additional backend instances could be introduced if the number of users or requests increased.

### 17.3 Availability

NGINX and multiple backend instances provided a development environment for exploring application availability and request distribution.

The final application uses MongoDB Atlas for managed cloud database hosting.

However, the single Express backend remains a potential single point of failure.

The final application does not claim to provide a complete high-availability architecture.

### 17.4 Maintainability

Maintainability is supported through:

- Separation of frontend and backend responsibilities.
- Reusable React components.
- Centralised CSS.
- Environment-based configuration.
- Documented REST endpoints.
- Clearly commented source code.
- Reduced external dependencies.

### 17.5 Portability

Docker was explored as a method of packaging and running application services consistently.

The final assessment version can be installed using Node.js and npm without requiring container infrastructure.

### 17.6 Architectural Trade-Off

The final architecture prioritises simplicity, maintainability and ease of assessment.

Infrastructure components should be introduced when justified by actual application requirements rather than simply because they are available.

---

## 18. Build and Deployment

### 18.1 Generate the Frontend Build

```powershell
npm run build
```

Vite processes the React components, JavaScript, CSS and application assets.

The generated frontend files are placed in:

```text
dist/
```

The build process produces optimised static frontend assets suitable for deployment.

### 18.2 Preview the Frontend Build

```powershell
npm run preview
```

This starts Vite's local preview server.

The preview server is intended for inspecting the generated frontend build.

A separate production API routing configuration would be required to ensure that frontend /api requests reach Express in a deployed environment.

### 18.3 Development Proxy

The vite.config.js file forwards frontend requests beginning with /api to Express on port 3000.

For example:

```text
Frontend request:

http://localhost:5173/api/courses

Forwarded backend request:

http://localhost:3000/courses
```

The /api prefix is removed during proxy forwarding.

This allows React to use relative API URLs.

```javascript
fetch("/api/courses");
```

The Vite development proxy is not a replacement for a production reverse proxy or deployment configuration.

### 18.4 npm Commands

| Command | Purpose |
|---|---|
| npm install | Install dependencies |
| npm ci | Install dependencies from package-lock.json |
| npm start | Start Express backend |
| npm run dev | Start React development server |
| npm run build | Generate frontend build |
| npm run preview | Preview generated frontend |
| npm audit | Inspect known dependency vulnerabilities |

### 18.5 Submission Packaging

The assessment submission should contain the application source code, configuration template, dependency definitions and documentation.

The following should normally be excluded:

```text
node_modules/
dist/
.env
```

The assessor can regenerate dependencies and the frontend build using the documented npm commands.

---

## 19. Current Limitations

The final application is intentionally limited to the assessment scope.

The following features are not implemented:

- User registration and authentication.
- Role-based access control.
- Persistent student enrolment records.
- Payment processing.
- Permanent course deletion.
- Course creation through the administration user interface.
- Production deployment configuration.
- Automated regression testing.
- Production monitoring and alerting.
- Redis caching in the final version.
- NGINX load balancing in the final version.
- Docker containerisation in the final version.

The Enrol Now button currently demonstrates frontend event handling by displaying an acknowledgement message. It does not create a persistent enrolment record.

Unpublished courses are excluded from the Home page through frontend filtering. Publication status is not an access-control mechanism.

The earlier infrastructure implementation is retained separately for future experimentation.

---

## 20. Future Enhancements

Possible future enhancements include:

- User authentication and authorisation.
- Student registration and enrolment management.
- Course creation through the administration interface.
- Server-side filtering of published courses.
- Search, sorting and pagination.
- Automated unit and integration testing.
- API documentation using OpenAPI.
- Production security hardening.
- Redis caching where performance requirements justify it.
- NGINX reverse proxy and load balancing.
- Docker-based deployment.
- Continuous integration and continuous deployment.
- Cloud application hosting.
- Application monitoring and logging.

These enhancements are outside the scope of the current minimal assessment submission.

---

## 21. Conclusion

The Curious Minds Academy – MicroCourses demonstrates the practical development of a full-stack web application using the MERN architecture.

The project progressed from a static React application to a database-driven application with an Express REST API and persistent MongoDB storage.

During development, additional backend and infrastructure technologies were explored, including local MongoDB, Redis, NGINX, load balancing and Docker containerisation.

The database was subsequently migrated to MongoDB Atlas, and the application was simplified to provide a focused assessment submission with fewer infrastructure dependencies.

The final application demonstrates:

- Component-based frontend development.
- Backend application development.
- REST API implementation.
- Asynchronous JavaScript programming.
- JSON communication.
- NoSQL database modelling.
- Cloud database integration.
- Database migration.
- Data validation and error handling.
- Responsive web design.
- Environment-based configuration.
- Consideration of security, maintainability, performance and scalability.

The project also demonstrates the importance of selecting an architecture appropriate to the application's actual requirements.

The final submission retains the essential MERN application components while avoiding unnecessary infrastructure complexity.

---

Developed by Farzin Frank

IATD Web Development (Back-End) – December 2026