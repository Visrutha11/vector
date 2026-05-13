// textNode.js

import { useState, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import styled from 'styled-components';
import { colors, nodeVariants } from '../styles';

const NodeWrapper = styled.div`
  min-width: 200px;
  max-width: 400px;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  font-size: 12px;
  ${nodeVariants.text}
`;

const NodeHeader = styled.div`
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 8px;
  color: ${colors.text};
`;

const TextAreaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  min-height: 60px;
  max-height: 300px;
  padding: 8px;
  border: 1px solid ${colors.border};
  border-radius: 4px;
  font-size: 11px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
  }
`;

const VariableLabel = styled.div`
  font-size: 10px;
  color: ${colors.warning};
  font-weight: 600;
  padding: 4px;
  background: rgba(255, 149, 0, 0.1);
  border-radius: 4px;
`;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  // Extract variables from text
  const variables = useMemo(() => {
    const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
    const vars = [];
    let match;

    while ((match = regex.exec(currText)) !== null) {
      if (!vars.includes(match[1])) {
        vars.push(match[1]);
      }
    }

    return vars;
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <NodeWrapper>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
      />
      <NodeHeader>📝 Text</NodeHeader>
      <TextAreaWrapper>
        <StyledTextarea
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text... Use {{variableName}} for inputs"
        />
        {variables.length > 0 && (
          <VariableLabel>
            📌 Variables: {variables.join(', ')}
          </VariableLabel>
        )}
      </TextAreaWrapper>

      {/* Variable input handles */}
      {variables.map((variable, index) => (
        <Handle
          key={`var-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${variable}`}
          style={{ top: `${120 + index * 30}px` }}
        />
      ))}

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </NodeWrapper>
  );
};
