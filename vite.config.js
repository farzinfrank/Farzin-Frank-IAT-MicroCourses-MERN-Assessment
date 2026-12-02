// Import the function used to configure Vite.
import { defineConfig } from "vite";

// Import the React plugin so Vite understands React and JSX.
import react from "@vitejs/plugin-react";

// Export the configuration used by the Vite development server.
export default defineConfig({

  // Enable React support.
  plugins: [react()],

  // Configure the frontend development server.
  server: {

    // Run the React frontend on port 5173.
    port: 5173,

    // A proxy forwards requests from one server to another.
    proxy: {

      // Intercept requests that begin with /api.
      "/api": {

        // Forward those requests to our Express backend.
        target: "http://127.0.0.1:3000",

        // Change the request's Host header to match the backend.
        changeOrigin: true,

        // Remove /api from the beginning of the request path.
        //
        // Example:
        // React requests: /api/courses
        // Express receives: /courses
        rewrite: (path) => path.replace(/^\/api/, "")

      }

    }

  }

});