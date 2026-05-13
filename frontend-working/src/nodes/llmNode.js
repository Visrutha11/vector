// llmNode.js

import { Handle, Position } from 'reactflow';
import styled from 'styled-components';
import { colors, nodeVariants } from '../styles';

const NodeWrapper = styled.div`
  min-width: 200px;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  font-size: 12px;
  ${nodeVariants.llm}
`;

const NodeHeader = styled.div`
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 8px;
  color: ${colors.text};
`;

const Description = styled.div`
  font-size: 11px;
  color: ${colors.textSecondary};
`;

export const LLMNode = ({ id, data }) => {
  return (
    <NodeWrapper>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{top: `${100/3}%`}}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{top: `${200/3}%`}}
      />
      <NodeHeader>🤖 LLM</NodeHeader>
      <Description>Language Model Processing</Description>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />
    </NodeWrapper>
  );
};
