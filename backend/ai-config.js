// ai-config.js

const { OpenAI } = require('openai');

// Check if the API key is present in the environment variables
if (!process.env.OPENAI_API_KEY) {
    console.error("CRITICAL ERROR: OPENAI_API_KEY is not set in the .env file!");
    // Exit the process or throw an error if the key is missing, as the AI routes won't work
    throw new Error("Missing OPENAI_API_KEY environment variable.");
}

// Initialize the OpenAI client
// The constructor automatically reads the OPENAI_API_KEY from process.env
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Export the configured client for use in other files (like aiRoutes.js)
module.exports = openai;