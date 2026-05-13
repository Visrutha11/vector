// draggableNode.js

import styled from 'styled-components';
import { colors } from './styles';

const DragItem = styled.div`
  cursor: grab;
  min-width: 100px;
  padding: 12px;
  border-radius: 8px;
  background: linear-gradient(135deg, ${colors.primary}, #8b7dff);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
  text-align: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(108, 99, 255, 0.3);
  }

  &:active {
    cursor: grabbing;
  }
`;

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <DragItem
      onDragStart={(event) => onDragStart(event, type)}
      draggable
    >
      {label}
    </DragItem>
  );
};
  