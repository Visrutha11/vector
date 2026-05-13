// outputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import styled from 'styled-components';
import { colors, nodeVariants } from '../styles';

const NodeWrapper = styled.div`
  min-width: 180px;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  font-size: 12px;
  ${nodeVariants.output}
`;

const NodeHeader = styled.div`
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 8px;
  color: ${colors.text};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
`;

const Label = styled.label`
  font-weight: 500;
  color: ${colors.text};
`;

const Input = styled.input`
  padding: 6px;
  border: 1px solid ${colors.border};
  border-radius: 4px;
  font-size: 11px;

  &:focus {
    outline: none;
    border-color: ${colors.danger};
    box-shadow: 0 0 0 3px rgba(255, 59, 48, 0.1);
  }
`;

const Select = styled.select`
  padding: 6px;
  border: 1px solid ${colors.border};
  border-radius: 4px;
  font-size: 11px;

  &:focus {
    outline: none;
    border-color: ${colors.danger};
  }
`;

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <NodeWrapper>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
      />
      <NodeHeader>📤 Output</NodeHeader>
      <FormGroup>
        <Label>Name:</Label>
        <Input
          type="text"
          value={currName}
          onChange={handleNameChange}
          placeholder="output_1"
        />
        <Label>Type:</Label>
        <Select value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
          <option value="File">File</option>
        </Select>
      </FormGroup>
    </NodeWrapper>
  );
};
