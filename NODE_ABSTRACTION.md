# Node Abstraction Documentation

## Overview

The node abstraction system is built on the `BaseNode` class, which provides a foundation for all node types. This allows for rapid node creation with consistent behavior and styling.

## BaseNode Class

### Core Methods

#### `getVariant()`
Returns the styling variant for the node.

```javascript
getVariant() {
  return 'input'; // 'input', 'output', 'text', 'llm', 'default'
}
```

#### `getHandles()`
Defines input/output connection points.

```javascript
getHandles() {
  return [
    {
      id: 'input',
      type: 'target',
      position: Position.Left,
      isConnectable: true,
    },
    {
      id: 'output',
      type: 'source',
      position: Position.Right,
      isConnectable: true,
    },
  ];
}
```

#### `getLabel()`
Returns the node header/title.

```javascript
getLabel() {
  return 'My Node';
}
```

#### `getContent()`
Returns the node body content (can include React components).

```javascript
getContent() {
  return 'Node description';
}
```

#### `handleDataChange(key, value)`
Updates node state.

```javascript
this.handleDataChange('text', newValue);
```

## Creating a New Node

### Minimal Example

```javascript
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

class MyCustomNode extends BaseNode {
  getVariant() {
    return 'default';
  }

  getHandles() {
    return [
      { id: 'input', type: 'target', position: Position.Left },
      { id: 'output', type: 'source', position: Position.Right },
    ];
  }

  getLabel() {
    return 'My Custom Node';
  }

  getContent() {
    return 'Custom content here';
  }
}

export default MyCustomNode;
```

### Advanced Example (with interactive content)

```javascript
import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';
import styled from 'styled-components';

const Input = styled.input`
  width: 100%;
  padding: 4px;
`;

class AdvancedNode extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: props.data?.value || '',
    };
  }

  getHandles() {
    return [
      { id: 'in', type: 'target', position: Position.Left },
      { id: 'out', type: 'source', position: Position.Right },
    ];
  }

  getLabel() {
    return 'Advanced Node';
  }

  getContent() {
    return (
      <Input
        value={this.state.value}
        onChange={(e) => this.setState({ value: e.target.value })}
      />
    );
  }
}

export default AdvancedNode;
```

## Node Examples

### Input Node
- **Purpose**: Start of pipeline
- **Handles**: 1 output
- **Variant**: 'input' (green)

### Output Node
- **Purpose**: End of pipeline
- **Handles**: 1 input
- **Variant**: 'output' (red)

### Text Node
- **Purpose**: Text input with variables
- **Handles**: 1 input, 1 output, + dynamic handles for variables
- **Features**: Auto-resize, variable extraction
- **Variant**: 'text' (blue)

### LLM Node
- **Purpose**: Language model interaction
- **Handles**: 1 input, 1 output
- **Variant**: 'llm' (orange)

### Data Processor
- **Purpose**: General data transformation
- **Handles**: 1 input, 1 output
- **Variant**: 'default' (gray)

### Filter Node
- **Purpose**: Conditional branching
- **Handles**: 1 input, 2 outputs (true/false)
- **Variant**: 'default'

### Transformer Node
- **Purpose**: Multiple input transformation
- **Handles**: 2 inputs (A, B), 1 output
- **Variant**: 'default'

### Validator Node
- **Purpose**: Data validation
- **Handles**: 1 input, 2 outputs (valid/invalid)
- **Variant**: 'default'

### Aggregator Node
- **Purpose**: Combine multiple inputs
- **Handles**: 3 inputs, 1 output
- **Variant**: 'default'

## Styling Variants

Styles are defined in `styles.js` and can be applied via the `getVariant()` method:

- **input**: Green left border, light blue background
- **output**: Red left border, light blue background
- **text**: Blue left border, light cyan background
- **llm**: Orange left border, light orange background
- **default**: Gray border, white background

## Handle Position Guide

```
           Position.Top
              ▲
              │
Left ◄────────●────────► Right
              │
              ▼
         Position.Bottom
```

## Common Patterns

### Multiple Inputs
```javascript
getHandles() {
  return [
    { id: 'input_1', type: 'target', position: Position.Left },
    { id: 'input_2', type: 'target', position: Position.Left },
    { id: 'output', type: 'source', position: Position.Right },
  ];
}
```

### Branching Logic
```javascript
getHandles() {
  return [
    { id: 'input', type: 'target', position: Position.Left },
    { id: 'output_true', type: 'source', position: Position.Right },
    { id: 'output_false', type: 'source', position: Position.Right },
  ];
}
```

### Dynamic Handles
See `TextNode.js` for example of dynamically generating handles based on content.

## Integration with App

Register new nodes in `App.js`:

```javascript
import MyCustomNode from './nodes/MyCustomNode';

const nodeTypes = {
  // ... existing nodes
  myCustom: MyCustomNode,
};
```

Use in pipeline:
```javascript
const nodes = [
  {
    id: '1',
    type: 'myCustom',
    data: { label: 'My Node', customData: 'value' },
    position: { x: 0, y: 0 },
  },
];
```
