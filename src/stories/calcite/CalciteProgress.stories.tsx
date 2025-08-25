// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteProgressComponent = ({ ...args }) => {
  return (
    <calcite-progress
      type={args.type}
      value={args.value}
      text={args.text}
      label={args.label}
      reversed={args.reversed}
    />
  );
};

const meta = {
  title: 'Calcite/Progress',
  component: CalciteProgressComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['determinate', 'indeterminate'],
      description: 'Specifies the type of progress indicator',
    },
    value: {
      control: { type: 'range', min: 0, max: 1, step: 0.1 },
      description: 'Progress value (0 to 1 for determinate type)',
    },
    text: {
      control: 'text',
      description: 'Text to display alongside the progress',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the progress',
    },
    reversed: {
      control: 'boolean',
      description: 'When true, the progress fills from right to left',
    },
  },
  args: {
    type: 'determinate',
    value: 0.5,
    text: '50% complete',
    label: 'Progress indicator',
    reversed: false,
  },
} satisfies Meta<typeof CalciteProgressComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Determinate: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <calcite-progress type="determinate" value="0.2" text="20%" />
      <calcite-progress type="determinate" value="0.5" text="50%" />
      <calcite-progress type="determinate" value="0.8" text="80%" />
      <calcite-progress type="determinate" value="1" text="100%" />
    </div>
  ),
};

export const Indeterminate: Story = {
  args: {
    type: 'indeterminate',
    text: 'Loading...',
  },
};

export const WithoutText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <calcite-progress type="determinate" value="0.3" />
      <calcite-progress type="determinate" value="0.7" />
      <calcite-progress type="indeterminate" />
    </div>
  ),
};

export const Reversed: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <div>
        <h4>Normal Direction</h4>
        <calcite-progress type="determinate" value="0.6" text="60%" />
      </div>
      <div>
        <h4>Reversed Direction</h4>
        <calcite-progress type="determinate" value="0.6" text="60%" reversed />
      </div>
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <calcite-card>
        <div slot="title">File Upload</div>
        <div slot="subtitle">Uploading document.pdf</div>
        <div style={{ padding: '16px 0' }}>
          <calcite-progress type="determinate" value="0.75" text="75% complete" />
        </div>
        <calcite-button slot="footer-end" appearance="outline" scale="s">Cancel</calcite-button>
      </calcite-card>
      
      <calcite-card>
        <div slot="title">Processing Data</div>
        <div slot="subtitle">Analyzing results...</div>
        <div style={{ padding: '16px 0' }}>
          <calcite-progress type="indeterminate" text="Processing..." />
        </div>
      </calcite-card>
    </div>
  ),
};