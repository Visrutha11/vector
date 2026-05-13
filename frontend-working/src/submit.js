// submit.js

import axios from 'axios';
import styled from 'styled-components';
import { useStore } from './store';
import { colors, globalStyles } from './styles';

const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  gap: 10px;
`;

const SubmitBtn = styled.button`
  ${globalStyles.button}
`;

const StatusText = styled.div`
  font-size: 12px;
  color: ${props => props.error ? colors.danger : colors.success};
`;

const BACKEND_URL = 'http://localhost:8000';

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));

  const handleSubmit = async () => {
    try {
      // Prepare payload
      const payload = {
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          data: node.data,
          position: node.position,
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
        })),
      };

      console.log('Submitting pipeline:', payload);

      // Send to backend
      const response = await axios.post(`${BACKEND_URL}/pipelines/parse`, payload);

      console.log('Backend response:', response.data);

      // Display results in alert
      const { num_nodes, num_edges, is_dag } = response.data;
      const dagStatus = is_dag ? 'Yes ✓' : 'No ✗';

      alert(
        `Pipeline Analysis:\n\n` +
        `📊 Nodes: ${num_nodes}\n` +
        `🔗 Edges: ${num_edges}\n` +
        `🔄 Is DAG (No Cycles): ${dagStatus}`
      );
    } catch (error) {
      console.error('Error submitting pipeline:', error);

      if (error.response) {
        alert(`Error: ${error.response.data?.detail || error.message}`);
      } else if (error.request) {
        alert('Error: Could not reach backend. Make sure the backend is running on http://localhost:8000');
      } else {
        alert(`Error: ${error.message}`);
      }
    }
  };

  return (
    <ButtonContainer>
      <SubmitBtn onClick={handleSubmit}>
        🚀 Submit Pipeline
      </SubmitBtn>
    </ButtonContainer>
  );
};
