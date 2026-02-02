# Email Service – RabbitMQ Consumer (Direct + Fanout)
## Event-Driven Microservices using NestJS + PostgreSQL

This Email Service acts as a **consumer service** in a **RabbitMQ-based microservices architecture**.
It listens for events published by other services (like **Post Service or Notification Service**) and sends emails accordingly.

This project demonstrates **how backend systems handle asynchronous email processing using message brokers**.
The goal is to show how email sending can be **decoupled** from main application logic to improve **scalability and reliability**.

---

## What is RabbitMQ (Easy Explanation)

RabbitMQ is a **message broker** that sits between services.

Instead of one service directly sending emails,
messages flow through **RabbitMQ** like this:

Producer → Exchange → Queue → Consumer

This ensures:

- **Loose coupling** between services
- **Asynchronous** communication
- Better **scalability**
- No dependency on producer availability

---

## RabbitMQ Exchange Types (Concept)

RabbitMQ supports **4 types of exchanges**:

- Direct Exchange
- Fanout Exchange
- Topic Exchange
- Headers Exchange

In this project, I have implemented **2 exchange types**:

- Direct Exchange
- Fanout Exchange

These two are the most commonly used patterns in real production systems.

---

## Why Direct and Fanout Only?

Direct and Fanout exchanges cover most backend use cases:

- **Direct Exchange**
  - One message → one queue → one consumer
  - Used for task-based processing (e.g., sending a single email)

- **Fanout Exchange**
  - One message → multiple queues → multiple consumers
  - Used for broadcasting events (e.g., sending the same email to multiple systems)

Topic and Headers exchanges are intentionally skipped to keep the architecture simple and focused.

---

## Messaging Patterns Implemented

### 1. Direct Exchange (Point-to-Point)

Used when only one **consumer** should process a message.

Flow:
Post Service / Notification Service → Direct Exchange → Email Queue → Email Service

Use cases:

- Sending transactional emails
- Sending order confirmations
- Sending password reset links

In this project:

- **Email Service** listens to a direct queue
- Only one email consumer receives the message and sends the email

---

### 2. Fanout Exchange (Publish-Subscribe)

Used when **multiple services** need to react to the same event.

Flow:
Post Service / Notification Service → Fanout Exchange → Multiple Queues → Multiple Consumers

Use cases:

- Broadcast system notifications via email
- Trigger multiple downstream email services
- Sync email logs or analytics

---

## Real-World Flow Implemented

When an event occurs (like a new post or notification):

1. Producer service publishes an event to RabbitMQ
2. Email Service consumes the event
3. Emails are sent independently

Email Service does NOT care:

- Which service produced the message
- How many other consumers process the same message
- Whether the producer is currently down

This is how large-scale systems handle emails reliably.

---

## Tech Stack Used

- NestJS
- RabbitMQ
- @nestjs/microservices
- PostgreSQL
- TypeORM
- nodemailer
- amqplib
- amqp-connection-manager
- Docker (RabbitMQ)
- RabbitMQ Management UI
- Postman

---

## Project Folder Structure

```
src/
├── database/
│   └── entities/
│       └── email.entity.ts
├── modules/
│   └── email/
│       ├── email.controller.ts
│       └── email.service.ts
├── app.module.ts
└── main.ts
```

---

## Setup Instructions

### Clone Repository
git clone <https://github.com/Deeksha1108/RabbitMQ_EmailService.git>
cd email-service
npm install

---

### Start RabbitMQ using Docker
docker run -d \
--hostname rabbitmq \
--name rabbitmq \
-p 5672:5672 \
-p 15672:15672 \
rabbitmq:3-management

RabbitMQ Dashboard:
http://localhost:15672

Username: guest
Password: guest

---

### Start Email Service
npm run start:dev

---

## API Endpoint (Optional)

This service mainly consumes messages, so API endpoints are minimal.
Example endpoint for testing:

POST /emails/test

Request Body:

{
  "to": "user@example.com",
  "subject": "Test Email",
  "body": "Hello from Email Service"
}

---

## Internal Working (Step-by-Step)

1. Email Service consumes messages from RabbitMQ
2. Exchange routes the message:
   - Direct → single queue
   - Fanout → multiple queues
3. Emails are sent using nodemailer or SMTP configuration
4. Logs are maintained for success/failure
5. Each consumer acts independently

---

## RabbitMQ Management UI Verification

Open:
http://localhost:15672

Check:

- Exchanges → Direct / Fanout exchanges
- Queues → Email queues
- Bindings → Exchange-to-queue mapping
- Message rates → publish / deliver metrics

Note:
If consumers acknowledge messages, they may disappear from queues — this is normal.

---

## Production-Level Concepts Applied

- Event-driven architecture
- Loose coupling
- Asynchronous messaging
- Fault tolerance
- Horizontal scalability
- Clean separation of concerns
- Reliable email delivery without blocking main services

---

## What I Learned from This Project

- How **RabbitMQ** works for email consumers
- Difference between **Direct and Fanout** exchanges
- How **publish-subscribe** systems work
- How NestJS integrates **RabbitMQ for email processing**
- How to decouple email sending from main application
- How to monitor message flow using RabbitMQ UI

---

## Made By Deeksha

This Email Service demonstrates **real-world RabbitMQ consumer** integration using NestJS
with both **Direct and Fanout** messaging patterns.
It acts as a clean **email processing service** in an **event-driven architecture**.
