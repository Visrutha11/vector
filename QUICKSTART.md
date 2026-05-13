# Quick Start Guide

## Prerequisites
- Node.js and npm installed
- Python 3.8+ installed
- Git (optional)

## Step 1: Setup Frontend

```bash
# Navigate to frontend directory
cd v:\vector\frontend

# Install dependencies
npm install

# Start development server
npm start
```

✓ Frontend runs on http://localhost:3000

## Step 2: Setup Backend (in a new terminal)

```bash
# Navigate to backend directory
cd v:\vector\backend

# Install Python dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload
```

✓ Backend runs on http://localhost:8000

## Step 3: Test the Application

1. Open http://localhost:3000 in your browser
2. You'll see a sample pipeline with 3 nodes already connected
3. Click "Submit Pipeline" button
4. An alert should appear with:
   - Number of nodes (3)
   - Number of edges (2)
   - DAG status (True)

## Creating Your Own Pipeline

1. **Add Nodes**:
   - Drag nodes from the available node types
   - Select from: Input, Output, Text, LLM, DataProcessor, Filter, Transformer, Validator, Aggregator

2. **Connect Nodes**:
   - Click on an output handle (right side)
   - Drag to an input handle (left side)
   - Release to create connection

3. **Configure Text Node** (Optional):
   - Click on a Text node
   - Enter text like: "Hello {{user}}, your ID is {{id}}"
   - Watch as new input handles appear for each variable

4. **Submit and Validate**:
   - Click "Submit Pipeline"
   - Backend analyzes:
     - Total node count
     - Total edge count
     - Whether graph is a DAG (no cycles)
   - Results display in popup alert

## Testing Cycle Detection

The backend automatically detects cyclic graphs:

**Example Cycle (will show is_dag: false):**
```
Node1 → Node2 → Node3 → Node1 (creates cycle)
```

**Example DAG (will show is_dag: true):**
```
Node1 → Node2 → Node3 (no cycles, linear flow)
```

## Troubleshooting

### "Cannot reach backend" error
- Ensure backend is running: `uvicorn main:app --reload`
- Check backend is on http://localhost:8000
- Verify no firewall blocking connections

### Frontend not loading
- Ensure Node.js is installed: `node --version`
- Try clearing node_modules: `rm -r node_modules` then `npm install`
- Check port 3000 is available

### Python module errors
- Reinstall requirements: `pip install -r requirements.txt --force-reinstall`
- Use Python 3.8+: `python --version`

## File Structure Reference

```
v:\vector\
├── frontend/
│   ├── src/
│   │   ├── nodes/          # Node components
│   │   ├── App.js          # Main React component
│   │   ├── styles.js       # Global styles
│   │   ├── submit.js       # Backend integration
│   │   └── index.js        # Entry point
│   ├── public/index.html
│   └── package.json
├── backend/
│   ├── main.py             # FastAPI app + DAG validation
│   └── requirements.txt
├── README.md               # Main documentation
├── NODE_ABSTRACTION.md     # Node system details
└── QUICKSTART.md           # This file
```

## API Testing (Optional)

Test backend directly with curl:

```bash
curl -X POST http://localhost:8000/pipelines/parse \
  -H "Content-Type: application/json" \
  -d '{
    "nodes": [
      {"id": "1", "type": "input", "data": {"label": "Input"}, "position": {"x": 0, "y": 0}}
    ],
    "edges": []
  }'
```

Should return:
```json
{
  "num_nodes": 1,
  "num_edges": 0,
  "is_dag": true
}
```

## Next Steps

- Experiment with different node combinations
- Create complex pipelines to test DAG detection
- Review NODE_ABSTRACTION.md to understand how to add custom nodes
- Check styles.js to customize colors and styling

Enjoy building pipelines! 🚀
