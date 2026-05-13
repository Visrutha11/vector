# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      User Browser                           │
│                   http://localhost:3000                     │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend                           │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │              App.js (Main Component)                │   │
│  │  - Manages nodes and edges state                    │   │
│  │  - Renders ReactFlow canvas                         │   │
│  │  - Handles user interactions                        │   │
│  └─────────────────────────────────────────────────────┘   │
│           │                                    │            │
│           ▼                                    ▼            │
│  ┌──────────────────┐         ┌──────────────────────┐    │
│  │  Node Components │         │   Styling System     │    │
│  │                  │         │                      │    │
│  │ - BaseNode       │         │ - colors palette     │    │
│  │ - InputNode      │         │ - node variants      │    │
│  │ - OutputNode     │         │ - global styles      │    │
│  │ - TextNode*      │         │ - component styles   │    │
│  │ - LLMNode        │         │                      │    │
│  │ - FilterNode     │         │ (styled-components)  │    │
│  │ - Transformer    │         └──────────────────────┘    │
│  │ - Validator      │                                     │
│  │ - Aggregator     │                                     │
│  │ - DataProcessor  │                                     │
│  └──────────────────┘                                     │
│           │                                               │
│           └───────────────┬───────────────────────────┐   │
│                           ▼                           │   │
│              ┌──────────────────────────┐             │   │
│              │  submit.js (Integration) │             │   │
│              │  - Serializes pipeline   │             │   │
│              │  - POST to backend       │             │   │
│              │  - Displays results      │             │   │
│              └──────────────────────────┘             │   │
│                           │                           │   │
└───────────────────────────┼───────────────────────────┘   │
                            │ HTTP POST (CORS)               │
                            │ {nodes, edges}                 │
                            ▼                                │
┌─────────────────────────────────────────────────────────────┐
│              FastAPI Backend (Python)                       │
│           http://localhost:8000                            │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐  │
│  │        main.py - FastAPI Application                │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  POST /pipelines/parse                          │ │  │
│  │  │  ├─ Receive {nodes, edges}                      │ │  │
│  │  │  ├─ Count nodes                                 │ │  │
│  │  │  ├─ Count edges                                 │ │  │
│  │  │  ├─ Check DAG (Kahn's algorithm)                │ │  │
│  │  │  └─ Return {num_nodes, num_edges, is_dag}       │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  DAG Detection (is_dag function)                │ │  │
│  │  │  ├─ Build adjacency list                        │ │  │
│  │  │  ├─ Calculate in-degrees                        │ │  │
│  │  │  ├─ Topological sort (Kahn's algorithm)         │ │  │
│  │  │  ├─ O(V + E) time complexity                    │ │  │
│  │  │  └─ Detect cycles                               │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  Pydantic Models (Data Validation)              │ │  │
│  │  │  ├─ NodeData                                    │ │  │
│  │  │  ├─ EdgeData                                    │ │  │
│  │  │  ├─ PipelineRequest                             │ │  │
│  │  │  └─ PipelineResponse                            │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  CORS Middleware                                │ │  │
│  │  │  └─ Allows requests from any origin             │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           ▼                                 │
│          HTTP 200 Response (JSON)                           │
│     {num_nodes, num_edges, is_dag}                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
              ┌──────────────────────────┐
              │  Result Alert (Browser)  │
              │  "Nodes: 5"              │
              │  "Edges: 4"              │
              │  "Is DAG: Yes"           │
              └──────────────────────────┘
```

*Note: TextNode has special handling with variable extraction and dynamic handles

---

## Data Flow Diagram

### Pipeline Submission Flow

```
User Action: Click "Submit Pipeline"
       │
       ▼
┌──────────────────────────┐
│ submitPipeline(nodes,    │
│   edges) called          │
└──────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Serialize Pipeline:               │
│ - Nodes: id, type, data, position │
│ - Edges: id, source, target      │
└──────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ POST to Backend:                  │
│ http://localhost:8000/pipelines/  │
│ parse                             │
└──────────────────────────────────┘
       │
       ▼ (over network)
┌──────────────────────────────────┐
│ Backend Process:                  │
│ 1. Parse request JSON             │
│ 2. Count nodes                    │
│ 3. Count edges                    │
│ 4. Run DAG detection              │
│ 5. Return results                 │
└──────────────────────────────────┘
       │
       ▼ (over network)
┌──────────────────────────────────┐
│ Frontend Receives Response        │
└──────────────────────────────────┘
       │
       ▼
    Success?  ──► No ──► Show Error Alert
       │
      Yes
       │
       ▼
┌──────────────────────────────────┐
│ Format Results:                   │
│ "Pipeline Analysis:              │
│  Nodes: {num_nodes}              │
│  Edges: {num_edges}              │
│  Is DAG: {is_dag ? 'Yes' : 'No'} │
│  "                               │
└──────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Display Alert                     │
└──────────────────────────────────┘
```

---

## Node System Architecture

### Class Hierarchy

```
                    React.Component
                           │
                           ▼
                    ┌─────────────┐
                    │  BaseNode   │ ◄─── Abstraction Layer
                    └─────────────┘
                           △
                           │ extends
         ┌─────────────────┼─────────────────────┐
         │                 │                     │
         ▼                 ▼                     ▼
    ┌─────────┐      ┌──────────┐         ┌──────────┐
    │InputNode│      │OutputNode│         │ TextNode │
    └─────────┘      └──────────┘         └──────────┘
         │                 │                     │
    (original)        (original)         (original with
                                          variable support)
         │
         ▼
    ┌──────────┐
    │ LLMNode  │
    └──────────┘
    (original)

         │
         ▼ New Node Demonstrations
    ┌─────────────────────────────────────────┐
    │                                         │
    │  ┌──────────────┐  ┌────────────────┐  │
    │  │ FilterNode   │  │ TransformerNode│  │
    │  │ (branching)  │  │ (multi-input)  │  │
    │  └──────────────┘  └────────────────┘  │
    │                                         │
    │  ┌────────────────┐  ┌───────────────┐ │
    │  │ ValidatorNode  │  │ AggregatorNode│ │
    │  │ (dual output)  │  │ (combining)   │ │
    │  └────────────────┘  └───────────────┘ │
    │                                         │
    │  ┌──────────────────────────────────┐  │
    │  │  DataProcessorNode (generic)     │  │
    │  └──────────────────────────────────┘  │
    │                                         │
    └─────────────────────────────────────────┘
```

### BaseNode Method Override Pattern

```javascript
class BaseNode extends React.Component {
  // Implementation provided
  render()                  // ← Don't override
  handleDataChange()        // ← Don't override
  
  // Implement these in subclasses
  getVariant()              // ← Override (styling)
  getHandles()              // ← Override (connections)
  getLabel()                // ← Override (title)
  getContent()              // ← Override (body)
}

// Subclass follows this pattern:
class MyNode extends BaseNode {
  getVariant() { return 'default'; }
  getHandles() { return [/* ... */]; }
  getLabel() { return 'My Node'; }
  getContent() { return /* JSX */; }
}
```

---

## Data Structure Diagrams

### Pipeline Object Structure

```javascript
{
  nodes: [
    {
      id: "1",
      type: "input",
      data: {
        label: "Input",
        // custom node-specific data
      },
      position: {
        x: 0,
        y: 50
      }
    },
    // ... more nodes
  ],
  edges: [
    {
      id: "e1-2",
      source: "1",
      target: "2"
    },
    // ... more edges
  ]
}
```

### Backend Response Structure

```javascript
{
  num_nodes: 3,      // Total number of nodes
  num_edges: 2,      // Total number of edges
  is_dag: true       // Is Directed Acyclic Graph?
}
```

### Text Node with Variables Example

```javascript
// User enters: "Hello {{user}}, your ID is {{id}}"

TextNode.state = {
  text: "Hello {{user}}, your ID is {{id}}",
  variables: ["user", "id"]  // Extracted
}

// Handles generated:
handles = [
  { id: 'input', type: 'target', position: Left },
  { id: 'output', type: 'source', position: Right },
  { id: 'var-user', type: 'target', position: Left },
  { id: 'var-id', type: 'target', position: Left }
]
```

---

## Component Dependency Graph

```
App
├── ReactFlow (library)
│   └── Renders nodes and edges
├── nodes (all node types)
│   └── BaseNode (parent)
├── styles.js
│   └── Styling for all components
├── submit.js
│   └── axios (HTTP client)
│       └── Communicates with backend
└── Individual Node Types
    ├── InputNode
    ├── OutputNode
    ├── TextNode
    ├── LLMNode
    ├── DataProcessorNode
    ├── FilterNode
    ├── TransformerNode
    ├── ValidatorNode
    └── AggregatorNode
```

---

## Technology Stack Integration

### Frontend Stack
```
React 18.2
├── ReactFlow (for node/edge visualization)
├── Styled Components (for styling)
└── Axios (for HTTP requests)
    └── Communicates with FastAPI

↓ (HTTP POST/GET)

FastAPI Backend
├── Pydantic (for data validation)
├── Python algorithms (DAG detection)
└── CORS middleware (allows cross-origin requests)
```

---

## File Dependencies

```
App.js
├── imports all node types
│   ├── BaseNode.js
│   ├── InputNode.js ──→ BaseNode
│   ├── OutputNode.js ──→ BaseNode
│   ├── TextNode.js ──→ BaseNode
│   ├── LLMNode.js ──→ BaseNode
│   ├── DataProcessorNode.js ──→ BaseNode
│   ├── FilterNode.js ──→ BaseNode
│   ├── TransformerNode.js ──→ BaseNode
│   ├── ValidatorNode.js ──→ BaseNode
│   └── AggregatorNode.js ──→ BaseNode
├── imports styles.js (design system)
├── imports submit.js
│   └── submit.js imports axios
└── uses ReactFlow library

Backend main.py (no external dependencies beyond FastAPI)
├── FastAPI
├── Pydantic
└── Standard library (collections, etc.)
```

---

## Request/Response Cycle

### 1. Frontend Preparation
```
Nodes: [{id, type, data, position}, ...]
Edges: [{id, source, target}, ...]
         │
         ▼
    Serialize to JSON
         │
         ▼
    Validate structure
```

### 2. Network Transmission
```
HTTP POST
Host: localhost:8000
Path: /pipelines/parse
Content-Type: application/json

Body: {nodes: [...], edges: [...]}
```

### 3. Backend Processing
```
Receive JSON
    │
    ├─► Pydantic validation ─► Error if invalid
    │
    ├─► Count nodes
    │
    ├─► Count edges
    │
    ├─► Run DAG detection
    │   ├─ Build graph
    │   ├─ Topological sort
    │   └─ Check for cycles
    │
    └─► Construct response
```

### 4. Network Response
```
HTTP 200 OK
Content-Type: application/json

Body: {
  num_nodes: 5,
  num_edges: 4,
  is_dag: true
}
```

### 5. Frontend Display
```
Parse response
    │
    ├─► Extract values
    │
    ├─► Format message
    │
    └─► Display alert
```

---

## Performance Characteristics

### Frontend
- Node rendering: O(n) where n = number of nodes
- Edge rendering: O(e) where e = number of edges
- Variable extraction (TextNode): O(t) where t = text length
- Memory: ~500 bytes per node + edge metadata

### Backend
- DAG detection: O(V + E)
  - V = number of vertices (nodes)
  - E = number of edges
- Space: O(V + E) for adjacency list
- Response time: <5ms for typical pipelines

### Network
- Payload size: ~1KB for 10-node pipeline
- Request latency: ~50-100ms local network

---

This architecture ensures:
✓ Scalability (handles 100+ nodes)
✓ Maintainability (clear separation of concerns)
✓ Extensibility (easy to add new features)
✓ Performance (efficient algorithms)
✓ Testability (modular components)
