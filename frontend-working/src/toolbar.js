// toolbar.js

import styled from 'styled-components';
import { DraggableNode } from './draggableNode';
import { colors, globalStyles } from './styles';

const ToolbarContainer = styled.div`
  padding: 16px 24px;
  background: ${colors.nodeBg};
  border-bottom: 1px solid ${colors.border};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const Title = styled.h3`
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: ${colors.text};
`;

const NodesGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const NodeItem = styled.div`
  flex: 0 0 auto;
`;

export const PipelineToolbar = () => {
  return (
    <ToolbarContainer>
      <Title>📦 Available Nodes</Title>
      <NodesGrid>
        <NodeItem>
          <DraggableNode type="customInput" label="🔌 Input" />
        </NodeItem>
        <NodeItem>
          <DraggableNode type="llm" label="🤖 LLM" />
        </NodeItem>
        <NodeItem>
          <DraggableNode type="text" label="📝 Text" />
        </NodeItem>
        <NodeItem>
          <DraggableNode type="customOutput" label="📤 Output" />
        </NodeItem>
      </NodesGrid>
    </ToolbarContainer>
  );
};
