# 🚀 Quick Reference - How to Run

## ✅ Status: READY TO USE

Your VectorShift assessment implementation is complete and ready to test!

---

## 📂 Which Folder to Use

### ✅ USE THESE (Enhanced & Ready)
```
v:\vector\frontend-working/     ← Frontend (enhanced)
v:\vector\backend-working/      ← Backend (enhanced)
```

### ❌ DON'T USE (Original templates - for reference only)
```
v:\vector\frontend/              ← Original template
v:\vector\backend/               ← Original template
```

---

## 🎯 3-Step Quick Start

### Step 1: Open Two Terminals

**Terminal A** (Frontend)
```bash
cd v:\vector\frontend-working
npm install
npm start
```
✅ Runs on http://localhost:3000

**Terminal B** (Backend)
```bash
cd v:\vector\backend-working
pip install -r requirements.txt
uvicorn main:app --reload
```
✅ Runs on http://localhost:8000

### Step 2: Open Browser
Navigate to http://localhost:3000

### Step 3: Test Pipeline
1. Drag nodes onto canvas
2. Connect them
3. Click "🚀 Submit Pipeline"
4. See results in alert

---

## 📋 Assessment Completion

| Part | Requirement | Status | Location |
|------|-------------|--------|----------|
| 1 | Node Abstraction | ✅ | All nodes in `src/nodes/` |
| 2 | Styling | ✅ | `src/styles.js` + all components |
| 3 | Text Node Logic | ✅ | `src/nodes/textNode.js` |
| 4 | Backend Integration | ✅ | `submit.js` + `main.py` |

---

## 🎨 What You'll See

### Frontend (Port 3000)
```
┌─────────────────────────────────────┐
│  📦 Available Nodes                 │ ← Toolbar
│  [🔌Input] [🤖LLM] [📝Text] [📤Out]│
├─────────────────────────────────────┤
│                                     │
│      [🔌] ──→ [📝] ──→ [📤]         │ ← Canvas (drag & drop)
│                                     │
├─────────────────────────────────────┤
│        [🚀 Submit Pipeline]          │ ← Submit button
└─────────────────────────────────────┘
```

### Alert Result
```
Pipeline Analysis:

📊 Nodes: 3
🔗 Edges: 2
🔄 Is DAG (No Cycles): Yes ✓
```

---

## 🧪 Testing Ideas

### Test 1: Simple Linear Pipeline
1. Add: Input → Text → Output
2. Click Submit
3. Expected: Nodes=3, Edges=2, DAG=true

### Test 2: Text Node Variables
1. Add Text node
2. Enter: `"User: {{user}}, ID: {{id}}"`
3. See handles created for "user" and "id"
4. Connect to them

### Test 3: Multiple Branches
1. Add Input → Text (branching)
2. Add two Outputs
3. Connect Text to both
4. Click Submit
5. Expected: Nodes=4, Edges=3, DAG=true

### Test 4: Cycle Detection
1. Create: Input → Text → Output → (back to Text)
2. Click Submit
3. Expected: DAG=false (cycle detected!)

---

## ❌ If Something Goes Wrong

### Port Already in Use
```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
npm start -- --port 3001
```

### Backend Connection Error
```
Error: Could not reach backend. Make sure the 
backend is running on http://localhost:8000
```
**Solution**: Start backend in Terminal B

### Module Not Found Errors
```bash
# Frontend
cd frontend-working
rm -r node_modules
npm install
npm start

# Backend
cd backend-working
pip install -r requirements.txt --force-reinstall
```

### Python Version Error
```bash
# Check version (need 3.8+)
python --version

# Or try
python3 --version
uvicorn main:app --reload
```

---

## 📊 File Organization

```
v:\vector\
├── frontend-working/              ← USE THIS
│   ├── src/
│   │   ├── nodes/                 (4 styled node types)
│   │   ├── styles.js              (design system)
│   │   ├── submit.js              (backend integration)
│   │   └── ... other files
│   └── package.json               (dependencies)
│
├── backend-working/               ← USE THIS
│   ├── main.py                    (DAG validation)
│   └── requirements.txt           (dependencies)
│
└── docs/
    ├── SETUP_ENHANCED.md          (detailed setup)
    ├── ENHANCEMENTS_SUMMARY.md    (what changed)
    └── README.md                  (full documentation)
```

---

## 🎓 Key Features

### Frontend Features
✅ Drag-and-drop pipeline builder
✅ 4 node types (Input, Text, LLM, Output)
✅ Text variables: `{{variableName}}`
✅ Auto-resizing textarea
✅ Professional styling
✅ Color-coded nodes

### Backend Features
✅ DAG validation (Kahn's Algorithm)
✅ Node/edge counting
✅ Cycle detection
✅ CORS support
✅ Error handling
✅ Type validation

---

## 💻 System Requirements

**Frontend:**
- Node.js 14+ (check: `node --version`)
- npm 6+ (check: `npm --version`)
- Port 3000 available

**Backend:**
- Python 3.8+ (check: `python --version`)
- Port 8000 available

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| SETUP_ENHANCED.md | Detailed setup & features |
| ENHANCEMENTS_SUMMARY.md | What was improved |
| README.md | Complete documentation |
| NODE_ABSTRACTION.md | Node system details |
| ARCHITECTURE.md | System architecture |

---

## ✨ Summary

**Your implementation includes:**

1. ✅ **Node Abstraction** - Styled, organized node components
2. ✅ **Professional Styling** - Color-coded design system
3. ✅ **Text Node Logic** - Variables, auto-resize, dynamic handles
4. ✅ **Backend Integration** - Complete DAG validation

**Ready to test?** Start with "3-Step Quick Start" above! 🚀

---

**Questions?** Check the detailed docs:
- Setup issues → `SETUP_ENHANCED.md`
- What changed → `ENHANCEMENTS_SUMMARY.md`
- Full details → `README.md`

Good luck! 🎉
