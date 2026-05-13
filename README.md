# VectorShift Frontend Technical Assessment

A comprehensive pipeline builder application built with React, ReactFlow, and FastAPI.

## Project Structure

```
v:\vector\
├── frontend/
│   ├── src/
│   │   ├── nodes/              # Node implementations
│   │   │   ├── BaseNode.js     # Abstract base class
│   │   │   ├── InputNode.js    # Input node
│   │   │   ├── OutputNode.js   # Output node
│   │   │   ├── TextNode.js     # Text node with variable support
│   │   │   ├── LLMNode.js      # LLM node
│   │   │   ├── DataProcessorNode.js
│   │   │   ├── FilterNode.js
│   │   │   ├── TransformerNode.js
│   │   │   ├── ValidatorNode.js
│   │   │   └── AggregatorNode.js
│   │   ├── App.js              # Main application
│   │   ├── styles.js           # Shared styling
│   │   ├── submit.js           # Backend integration
│   │   └── index.js            # Entry point
│   ├── public/
│   │   └── index.html
│   └── package.json
└── backend/
    ├── main.py                 # FastAPI application
    └── requirements.txt
```

## Setup Instructions

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd v:\vector\frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd v:\vector\backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

The backend will be available at `http://localhost:8000`

## Features Implemented

### Part 1: Node Abstraction ✓

The `BaseNode` class provides an abstract base for all nodes with:
- Common rendering logic and styling
- Handle management system
- State management
- Extensible method overrides

**Five new nodes created to demonstrate flexibility:**
1. **DataProcessorNode** - Single input/output for data transformation
2. **FilterNode** - Single input with dual outputs (true/false branches)
3. **TransformerNode** - Multiple inputs (A, B) with single output
4. **ValidatorNode** - Input validation with success/failure outputs
5. **AggregatorNode** - Multiple inputs (1, 2, 3) combined into single output

### Part 2: Styling ✓

Professional design system with:
- Color-coded nodes by type
- Consistent spacing and typography
- Hover effects and transitions
- Responsive layout
- Styled Components for CSS-in-JS
- Visual hierarchy

### Part 3: Text Node Logic ✓

Enhanced Text node with:
- **Auto-resizing**: Textarea grows/shrinks with content
- **Variable extraction**: Recognizes `{{variableName}}` patterns
- **Dynamic handles**: Creates input handles for each variable
- **JavaScript-valid identifiers**: Only accepts valid variable names

Example: Entering `"Hello {{user}}, your score is {{score}}"` creates two input handles.

### Part 4: Backend Integration ✓

Complete pipeline validation:
- **Frontend**: Sends nodes and edges to `/pipelines/parse`
- **Backend**: Validates pipeline structure
  - Counts nodes and edges
  - Detects cycles using Kahn's algorithm
  - Returns DAG status
- **Display**: User-friendly alert showing results

## How to Test

1. **Start both servers** (frontend and backend)
2. **Create a pipeline** by:
   - Dragging nodes from the node panel
   - Connecting them with edges
3. **Click "Submit Pipeline"** to:
   - Send data to backend
   - Receive validation results
   - View pipeline analysis

## API Endpoint

### POST /pipelines/parse

**Request:**
```json
{
  "nodes": [
    {"id": "1", "type": "input", "data": {...}, "position": {...}},
    {"id": "2", "type": "text", "data": {...}, "position": {...}}
  ],
  "edges": [
    {"id": "e1-2", "source": "1", "target": "2"}
  ]
}
```

**Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

## Key Technologies

- **Frontend**: React 18, ReactFlow, Styled Components
- **Backend**: FastAPI, Pydantic, CORS middleware
- **Graph Analysis**: Kahn's algorithm for DAG detection

## Node Abstraction Benefits

The BaseNode abstraction provides:
1. **DRY Principle**: Eliminates code duplication across nodes
2. **Consistency**: Unified styling and structure
3. **Scalability**: Easy to add new node types
4. **Maintainability**: Single point for common node behavior
5. **Extensibility**: Override methods for custom behavior

Creating a new node now requires just ~20 lines of code instead of ~80+.
