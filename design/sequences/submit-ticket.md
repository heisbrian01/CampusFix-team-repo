```mermaid
sequenceDiagram
    actor Student
    participant Server as Server (Express)
    participant Validator as TicketValidator
    participant Workflow as TicketWorkflow
    participant Ticket as TicketModel
    Student->>Server: POST /tickets (title, priority)
    Server->>Validator: validateTitle(title)
    alt valid input
        Validator-->>Server: true
        Server->>Ticket: new TicketModel(id, title, priority)
        Ticket-->>Server: ticket (OPEN)
        Server->>Workflow: calculatePriorityScore(priority, 0)
        Workflow-->>Server: score
        Server-->>Student: 201 Created (ticket, score)
    else invalid input
        Validator-->>Server: validation error
        Server-->>Student: 400 Bad Request
    end
```
