# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Test Endpoint
- **GET** `/test` - Test if server is working

## User Endpoints

### Get All Users
- **GET** `/users`
- **Response**: List of all users

### Get User by ID
- **GET** `/users/:id`
- **Parameters**: `id` (MongoDB ObjectId)
- **Response**: User details

### Create User
- **POST** `/users`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: Created user (password excluded)

### Update User
- **PUT** `/users/:id`
- **Parameters**: `id` (MongoDB ObjectId)
- **Body**: Partial user data
- **Response**: Updated user (password excluded)

### Delete User
- **DELETE** `/users/:id`
- **Parameters**: `id` (MongoDB ObjectId)
- **Response**: Success message

### Get User Count
- **GET** `/users/count`
- **Response**: Total number of users

## Todo Endpoints

### Get All Todos
- **GET** `/todos`
- **Response**: List of all todos

### Get Todo by ID
- **GET** `/todos/:id`
- **Parameters**: `id` (MongoDB ObjectId)
- **Response**: Todo details

### Create Todo
- **POST** `/todos`
- **Body**:
  ```json
  {
    "title": "Learn Node.js",
    "done": false
  }
  ```
- **Response**: Created todo

### Update Todo
- **PUT** `/todos/:id`
- **Parameters**: `id` (MongoDB ObjectId)
- **Body**: Partial todo data
- **Response**: Updated todo

### Delete Todo
- **DELETE** `/todos/:id`
- **Parameters**: `id` (MongoDB ObjectId)
- **Response**: Success message

### Get Todos by Status
- **GET** `/todos/status?done=true`
- **Query Parameters**: `done` (boolean)
- **Response**: Todos filtered by status

### Get Todo Count
- **GET** `/todos/count`
- **Response**: Total number of todos

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## Validation Rules

### User Validation
- **name**: Minimum 2 characters
- **email**: Valid email format
- **password**: Minimum 6 characters

### Todo Validation
- **title**: Required, not empty
- **done**: Boolean (optional, defaults to false)

## Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error
