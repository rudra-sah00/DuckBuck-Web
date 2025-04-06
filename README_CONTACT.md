# Contact Form API Integration

This document explains how to set up and test the contact form functionality.

## Overview

The contact form in the DuckBuck web application sends data to a secure backend API that stores contact messages in MongoDB. The API is protected by JWT token authentication and CORS restrictions.

## Setup

### Backend

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   npm run dev
   ```

### Getting an API Token

To obtain an API token for development/testing:

1. Make sure the backend is running
2. Open your browser or use a tool like curl/Postman
3. Visit: `http://localhost:5001/api/generate-token`
4. Copy the token value from the response

Example response:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Frontend Configuration

1. Create or update the `.env` file in the root directory with:
   ```
   VITE_API_URL=http://localhost:5001/api
   VITE_API_TOKEN=your_token_from_generate_token_endpoint
   ```

2. Start the frontend development server:
   ```
   npm run dev
   ```

## Testing the Contact Form

1. Open the Contact Us page in your browser
2. Fill out the form with valid information
3. Submit the form
4. You should see a success message if everything is configured correctly

## Troubleshooting

- If you see "Token is not valid" errors, get a new token from the `/api/generate-token` endpoint
- If you see CORS errors, make sure your frontend is running on a allowed origin (localhost:5173 or duckbuck.in)
- Check the console for detailed error messages

## Production Deployment

For production, make sure to:

1. Set up appropriate environment variables on your hosting platform
2. Generate and manage API tokens securely
3. Update the allowed origins in the backend CORS configuration if needed 