# Waitlist NestJS Module with Apollo GraphQL

A NestJS module implementing a waitlist feature using Apollo GraphQL with email validation and in-memory storage.

## Features

- GraphQL mutation: `addToWaitlist(email: String!)`
- GraphQL query: `getWaitlistStatus(email: String!)`
- Email validation using `class-validator`
- In-memory storage (no database required)
- Proper error handling with GraphQL errors
- Clean NestJS architecture (Modules, Resolvers, Services, DTOs)

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm run start:dev
```

2. The GraphQL playground will be available at:
```
http://localhost:3000/graphql
```

## GraphQL Schema

### Mutation: `addToWaitlist`

Adds an email to the waitlist.

**Input:**
```graphql
mutation {
  addToWaitlist(email: "user@example.com") {
    email
    isRegistered
    registeredAt
  }
}
```

**Response:**
```json
{
  "data": {
    "addToWaitlist": {
      "email": "user@example.com",
      "isRegistered": true,
      "registeredAt": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

**Errors:**
- If email is invalid: Validation error
- If email already exists: Conflict error

### Query: `getWaitlistStatus`

Checks if an email is registered in the waitlist.

**Input:**
```graphql
query {
  getWaitlistStatus(email: "user@example.com") {
    email
    isRegistered
    registeredAt
  }
}
```

**Response:**
```json
{
  "data": {
    "getWaitlistStatus": {
      "email": "user@example.com",
      "isRegistered": true,
      "registeredAt": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts          # Root module with GraphQL configuration
└── waitlist/
    ├── waitlist.module.ts # Waitlist module
    ├── waitlist.service.ts # Business logic with in-memory storage
    ├── waitlist.resolver.ts # GraphQL resolvers
    └── dto/
        ├── add-to-waitlist.dto.ts # Input DTO with validation
        └── waitlist-status.dto.ts # Output DTO
```

## Architecture

- **Module**: `WaitlistModule` - Encapsulates waitlist functionality
- **Service**: `WaitlistService` - Contains business logic and in-memory storage
- **Resolver**: `WaitlistResolver` - Handles GraphQL queries and mutations
- **DTOs**: Data Transfer Objects with validation decorators

## Validation

Email validation is performed using `class-validator` decorators:
- `@IsNotEmpty()` - Ensures email is provided
- `@IsEmail()` - Validates email format

## Error Handling

The application handles:
- Invalid email format (validation errors)
- Duplicate email registration (ConflictException)
- All errors are properly formatted as GraphQL errors

## Testing

You can test the API using the GraphQL Playground at `http://localhost:3000/graphql`:

1. **Add to waitlist:**
```graphql
mutation {
  addToWaitlist(email: "test@example.com") {
    email
    isRegistered
    registeredAt
  }
}
```

2. **Check status:**
```graphql
query {
  getWaitlistStatus(email: "test@example.com") {
    email
    isRegistered
    registeredAt
  }
}
```

3. **Try duplicate email (should error):**
```graphql
mutation {
  addToWaitlist(email: "test@example.com") {
    email
    isRegistered
    registeredAt
  }
}
```

4. **Try invalid email (should error):**
```graphql
mutation {
  addToWaitlist(email: "invalid-email") {
    email
    isRegistered
    registeredAt
  }
}
```
Thanks !