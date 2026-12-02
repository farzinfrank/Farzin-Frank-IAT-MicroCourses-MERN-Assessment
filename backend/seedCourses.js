
import { courses } from "../src/data/courses.js";

const API_URL = "http://localhost:3000/courses";

async function seedCourses() {
  console.log(`Preparing to insert ${courses.length} courses...`);

  let successful = 0;
  let failed = 0;

  for (const course of courses) {
    // Remove the temporary frontend ID.
    // MongoDB will generate its own ObjectId.
    const { id, ...courseData } = course;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(courseData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.details || result.error || "Unknown API error"
        );
      }

      successful++;
      console.log(`Added: ${result.title}`);
    } catch (error) {
      failed++;
      console.error(`Failed: ${course.title} - ${error.message}`);
    }
  }

  console.log("\nSeeding complete.");
  console.log(`Successful: ${successful}`);
  console.log(`Failed: ${failed}`);
}

seedCourses();
