import { css } from 'styled-components';

// Comprehensive color palette
export const colors = {
  primary: '#6C63FF',
  secondary: '#FF6584',
  success: '#34C759',
  warning: '#FF9500',
  danger: '#FF3B30',
  dark: '#1F2937',
  light: '#F3F4F6',
  border: '#E5E7EB',
  text: '#111827',
  textSecondary: '#6B7280',
  nodeBg: '#FFFFFF',
  nodeEdgeBg: '#EEF2FF',
  llmBg: '#FFF5E6',
  textBg: '#F0F9FF',
};

// Global styles for components
export const globalStyles = {
  appContainer: css`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100vh;
    background: ${colors.light};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  `,

  controlPanel: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: ${colors.nodeBg};
    border-bottom: 1px solid ${colors.border};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  `,

  title: css`
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    color: ${colors.text};
    letter-spacing: -0.5px;
  `,

  button: css`
    padding: 10px 20px;
    background: ${colors.primary};
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #5a52d5;
      box-shadow: 0 4px 12px rgba(108, 99, 255, 0.3);
    }

    &:active {
      transform: translateY(1px);
    }
  `,

  nodeBase: css`
    min-width: 160px;
    padding: 12px;
    border-radius: 8px;
    border: 2px solid;
    background: ${colors.nodeBg};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    font-size: 12px;
  `,

  nodeHeader: css`
    font-weight: 600;
    font-size: 13px;
    margin-bottom: 8px;
    color: ${colors.text};
  `,

  nodeContent: css`
    font-size: 12px;
    color: ${colors.textSecondary};
    word-break: break-word;
  `,

  input: css`
    width: 100%;
    padding: 8px;
    border: 1px solid ${colors.border};
    border-radius: 4px;
    font-size: 12px;
    font-family: inherit;
    resize: none;

    &:focus {
      outline: none;
      border-color: ${colors.primary};
      box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
    }
  `,
};

// Node variant styles
export const nodeVariants = {
  input: css`
    border-color: ${colors.success};
    background: ${colors.nodeEdgeBg};
    border-left: 4px solid ${colors.success};
  `,

  output: css`
    border-color: ${colors.danger};
    background: ${colors.nodeEdgeBg};
    border-left: 4px solid ${colors.danger};
  `,

  text: css`
    border-color: ${colors.primary};
    background: ${colors.textBg};
    border-left: 4px solid ${colors.primary};
  `,

  llm: css`
    border-color: ${colors.warning};
    background: ${colors.llmBg};
    border-left: 4px solid ${colors.warning};
  `,

  default: css`
    border-color: ${colors.border};
    background: ${colors.nodeBg};
  `,
};
