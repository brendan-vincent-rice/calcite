import type { Preview } from '@storybook/react-vite'
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;