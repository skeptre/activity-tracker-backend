# Activity Tracker API Specification

## Overview

This document outlines the complete API specification for the Activity Tracker Backend. The API provides endpoints for user management, profile management, activity tracking, rankings, and health monitoring.

## Base URL

All endpoints can be accessed using either format:
- With `/api` prefix (recommended): `http://[hostname]/api/endpoint`
- Without prefix (legacy): `http://[hostname]/endpoint`

## Authentication

All endpoints (except health checks) require authentication. Authentication can be provided in either format:
- Standard: `Authorization: Bearer <token>`
- Legacy: `X-Authorization: <token>`

## Rate Limiting

- General endpoints: 100 requests per 15 minutes
- Steps endpoints: 10 requests per minute

## API Endpoints

### Health Monitoring

#### Basic Health Check
- **Endpoint**: `GET /health`
- **Description**: Check the basic health status of the service
- **Auth Required**: No
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "success": true,
      "data": {
        "status": "healthy",
        "database": "connected",
        "cache": "working",
        "metrics": {
          "uptime": 3600,
          "timestamp": 1716541234567,
          "memory": {
            "rss": 58179584,
            "heapTotal": 37281792,
            "heapUsed": 23825192,
            "external": 1984029
          },
          "cpu": {
            "user": 89012,
            "system": 12345
          }
        }
      }
    }
    ```

#### Detailed Health Metrics
- **Endpoint**: `GET /health/metrics`
- **Description**: Get detailed health metrics of the service
- **Auth Required**: No
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Detailed system metrics

### Rankings System

#### Get Today's Rankings
- **Endpoint**: 
  - `GET /api/rankings` (recommended)
  - `GET /rankings` (legacy)
- **Description**: Get the current day's step count rankings
- **Auth Required**: Yes
- **Query Parameters**:
  - `page`: Number (default: 1)
  - `pageSize`: Number (default: 20, max: 100)
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "success": true,
      "data": {
        "rankings": [
          {
            "id": 8,
            "name": "Ali Smith",
            "profileImage": null,
            "steps": 9876,
            "position": 1
          },
          {
            "id": 2,
            "name": "Jane Doe",
            "profileImage": null,
            "steps": 8765,
            "position": 2
          }
        ],
        "pagination": {
          "currentPage": 1,
          "pageSize": 20,
          "totalPages": 1,
          "totalItems": 5
        }
      }
    }
    ```

#### Get User Position
- **Endpoint**: 
  - `GET /api/rankings/position/:userId` (recommended)
  - `GET /rankings/position/:userId` (legacy)
- **Description**: Get a specific user's current position in today's rankings
- **Auth Required**: Yes
- **Path Parameters**:
  - `userId`: ID of the user to get position for
  - Use `me` to get current user's position
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "success": true,
      "data": {
        "position": 3,
        "steps": 7654
      }
    }
    ```

#### Update Steps
- **Endpoint**: 
  - `POST /api/rankings/steps` (recommended)
  - `POST /rankings/steps` (legacy)
- **Description**: Update or create step count for a user
- **Auth Required**: Yes
- **Request Body**:
  ```json
  {
    "userId": 8,
    "steps": 12345,
    "date": "2023-06-15"
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "success": true,
      "data": {
        "message": "Steps updated successfully"
      }
    }
    ```

### User Management

#### Create User Account
- **Endpoint**: `POST /api/users`
- **Description**: Create a new user account
- **Auth Required**: No
- **Request Body**: 
  ```json
  {
    "first_name": "String",
    "last_name": "String",
    "email": "String",
    "password": "String"
  }
  ```
- **Success Response**: 
  - **Code**: 201 CREATED
  - **Content**: 
    ```json
    {
      "user_id": 14
    }
    ```

#### Delete User Account
- **Endpoint**: `DELETE /api/users`
- **Description**: Delete a user account
- **Auth Required**: Yes
- **Success Response**:
  - **Code**: 200 OK

#### User Login
- **Endpoint**: `POST /api/users/login`
- **Description**: Authenticate a user
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "email": "String",
    "password": "String"
  }
  ```
- **Success Response**:
  - **Code**: 200 OK
  - **Content**:
    ```json
    {
      "user_id": 1,
      "session_token": "b5d9e7be6c97aa855f721b6e742120f2"
    }
    ```

#### User Logout
- **Endpoint**: `POST /api/users/logout`
- **Description**: Log out a user
- **Auth Required**: Yes
- **Success Response**:
  - **Code**: 200 OK

### Profile Management

#### Get User Profile
- **Endpoint**: `GET /api/profile`
- **Description**: Get the profile information for the authenticated user
- **Auth Required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Profile data object

#### Update User Profile
- **Endpoint**: `POST /api/profile`
- **Description**: Update the profile information for the authenticated user
- **Auth Required**: Yes
- **Request Body**:
  ```json
  {
    "first_name": "String",
    "last_name": "String",
    "email": "String",
    "password": "String" // optional
  }
  ```
- **Success Response**:
  - **Code**: 200 OK

#### Get User Metrics
- **Endpoint**: `GET /api/profile/metrics`
- **Description**: Get the body metrics for the authenticated user
- **Auth Required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Metrics data object

#### Update User Metrics
- **Endpoint**: `PATCH /api/profile/metrics`
- **Description**: Update the body metrics for the authenticated user
- **Auth Required**: Yes
- **Request Body**:
  ```json
  {
    "age": Number,
    "height": Number
  }
  ```
- **Success Response**:
  - **Code**: 200 OK

### Activity Management - Workouts

#### Add New Workout
- **Endpoint**: `POST /api/activity/workouts`
- **Description**: Record a new workout
- **Auth Required**: Yes
- **Request Body**:
  ```json
  {
    "workout_date": Number, // Unix timestamp
    "type": "String",
    "duration": Number, // minutes
    "calories_burned": Number,
    "intensity": Number // 0-3
  }
  ```
- **Success Response**:
  - **Code**: 201 CREATED
  - **Content**:
    ```json
    {
      "message": "success",
      "workout_id": 42
    }
    ```

#### Get All Workouts
- **Endpoint**: `GET /api/activity/workouts`
- **Description**: Get all workouts for the authenticated user
- **Auth Required**: Yes
- **Success Response**:
  - **Code**: 200 OK
  - **Content**: Array of workout objects

#### Get, Update or Delete Specific Workout
- **Endpoints**: 
  - `GET /api/activity/workouts/{workoutID}`
  - `PUT /api/activity/workouts/{workoutID}`
  - `DELETE /api/activity/workouts/{workoutID}`
- **Description**: Manage a specific workout
- **Auth Required**: Yes
- **Path Parameters**:
  - `workoutID`: ID of the workout
- **Success Responses**:
  - **GET Code**: 200 OK with workout details
  - **PUT Code**: 200 OK
  - **DELETE Code**: 200 OK

### Activity Management - Weight Records

Similar endpoints for managing weight records:
- `POST /api/activity/weight`
- `GET /api/activity/weight`
- `GET /api/activity/weight/{weightID}`
- `PUT /api/activity/weight/{weightID}`
- `DELETE /api/activity/weight/{weightID}`

### Activity Management - Goals

Similar endpoints for managing goals:
- `GET /api/activity/goals`
- `PUT /api/activity/goals/{goalID}`
- `POST /api/activity/goals/{goalID}/progress`
- `GET /api/activity/goals/{goalID}/progress`

## Error Response Format

All error responses follow this format:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

Common error codes:
- `UNAUTHORIZED`: Authentication is required
- `INVALID_TOKEN`: The provided token is invalid or expired
- `VALIDATION_ERROR`: The request contains invalid data
- `USER_NOT_FOUND`: The specified user does not exist
- `INTERNAL_ERROR`: An unexpected server error occurred

## Data Models

### Activities (Rankings)
- `activity_id`: Integer (Primary Key)
- `user_id`: Integer (Foreign Key)
- `steps`: Integer
- `date`: Date
- `created_at`: DateTime
- `updated_at`: DateTime

### User
- `user_id`: Integer (Primary Key)
- `first_name`: String
- `last_name`: String
- `email`: String (Unique)
- `password`: String (Hashed)
- `salt`: String
- `session_token`: String
- `last_active`: Date
- `creation_DATE`: Date

Plus additional models for workouts, weight records, goals, etc.

## Implementation Notes

1. All endpoints support both base URL formats for backward compatibility
2. Authentication supports both header formats
3. Rankings are cached for 5 minutes for performance
4. Health endpoints are not authenticated for monitoring systems
5. All dates should be in ISO 8601 format
6. User IDs may be numeric or string types depending on the context 