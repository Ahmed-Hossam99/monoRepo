# Virtual Machine Management Platform - Architecture Overview

## System Architecture

The Virtual Machine Management Platform is built using a microservices architecture with NestJS. The system consists of the following components:

1. **API Gateway** - Client-facing service that routes requests to appropriate microservices
2. **Auth Service** - Handles user authentication and authorization
3. **Machine Service** - Manages virtual machine lifecycle

![Architecture Diagram](https://i.imgur.com/XYZ123.png)

## Service Communication

Services communicate via HTTP REST APIs. The API Gateway routes client requests to the appropriate service and handles the responses. For inter-service communication, we use the following patterns:

1. **Synchronous Communication** - Direct HTTP calls for immediate responses
2. **Asynchronous Communication** - Outbox/Inbox pattern for reliable event-based communication

## Database Design

Each service has its own MongoDB database to ensure service independence:

1. **Auth Service Database**
   - Users collection: Stores user credentials and authentication information
   - Outbox collection: Stores events to be published to other services

2. **Machine Service Database**
   - Machines collection: Stores VM configurations and status
   - Users collection: Stores a replica of user data needed for VM operations
   - Outbox collection: Stores events to be published to other services

## Data Consistency

To maintain data consistency across services, we use the Outbox/Inbox pattern:

1. **Outbox Pattern**: When a service needs to notify other services about an event (e.g., user creation), it:
   - Stores the event in its local outbox collection as part of the same transaction
   - A background process periodically processes these events and sends them to the target service
   - Once successfully processed, the event is marked as completed

2. **Inbox Pattern**: When a service receives an event from another service, it:
   - Stores the event in its local inbox collection
   - Processes the event idempotently
   - Marks the event as processed to prevent duplicate processing

## Authentication Flow

1. User registers or logs in through the API Gateway
2. Auth Service validates credentials and issues JWT tokens (access + refresh)
3. API Gateway forwards the tokens to the client
4. Client includes the access token in subsequent requests
5. API Gateway validates the token with Auth Service before forwarding requests to other services

## Virtual Machine Creation Flow

1. Client sends VM creation request with parameters to API Gateway
2. API Gateway forwards the authenticated request to Machine Service
3. Machine Service:
   - Validates the request
   - Creates a VM record with status "creating"
   - Starts an asynchronous process to provision the VM
   - Returns the VM details to the client
4. Machine Service updates the VM status to "running" once provisioning is complete
5. Client can poll for VM status or receive notifications

## Error Handling

1. **Transactional Operations**: Critical operations use MongoDB transactions to ensure atomicity
2. **Retry Mechanism**: Failed operations in the outbox/inbox pattern are retried with exponential backoff
3. **Circuit Breaker**: Prevents cascading failures when a service is unavailable
4. **Graceful Degradation**: Services can operate with reduced functionality when dependent services are down

## Scalability Considerations

1. **Stateless Services**: All services are stateless and can be horizontally scaled
2. **Database Sharding**: MongoDB collections can be sharded for high-volume data
3. **Load Balancing**: Multiple instances of each service can be deployed behind a load balancer

## Security Measures

1. **JWT Authentication**: Secure token-based authentication
2. **Token Refresh**: Short-lived access tokens with refresh token mechanism
3. **Service-to-Service Authentication**: Services authenticate with each other using secure tokens
4. **Input Validation**: All incoming requests are validated using class-validator
5. **CORS Protection**: Configured to allow only trusted origins
