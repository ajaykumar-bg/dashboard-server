# GitHub Copilot Instructions for Express.js with MongoDB

## Project Context:

- This project is an Express.js application interacting with a MongoDB database using Mongoose.
- The application follows a RESTful API design.
- Error handling should be robust and user-friendly.

## Coding Style & Best Practices:

- Use `async/await` for asynchronous operations, especially for Mongoose interactions.
- Implement proper error handling using `try...catch` blocks in controllers and services.
- Sanitize user input to prevent common vulnerabilities (e.g., XSS, NoSQL injection).
- Use ES6+ syntax where applicable.
- Ensure code is well-commented for clarity.

## Code Structure:

- Organize files into logical directories (e.g., `routes`, `controllers`, `models`, `services`, `middleware`).
- Define Mongoose schemas in the `models` directory.
- Keep business logic in `services` and request handling in `controllers`.

## MongoDB & Mongoose:

- Use Mongoose for defining schemas and interacting with MongoDB.
- Employ Mongoose validation for data integrity.
- When suggesting queries, prioritize efficient indexing and query performance.
- Handle MongoDB connection and disconnection gracefully.

## Copilot Behavior:

- When generating code, prioritize secure and performant solutions.
- Provide clear and concise explanations for code suggestions.
- Offer alternative approaches when appropriate, explaining the trade-offs.
- Focus on generating complete and runnable code snippets.
- Adhere to the established project structure and naming conventions.

## Testing:

- Suggest unit tests for services and integration tests for routes/controllers.
- Prefer Jest for testing frameworks.
