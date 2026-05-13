import styled from 'styled-components';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { colors, globalStyles } from './styles';

const AppContainer = styled.div`
  ${globalStyles.appContainer}
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  overflow: hidden;
`;

function App() {
  return (
    <AppContainer>
      <PipelineToolbar />
      <MainContent>
        <PipelineUI />
      </MainContent>
      <SubmitButton />
    </AppContainer>
  );
}

export default App;
