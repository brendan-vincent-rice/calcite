// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteTooltipComponent = ({ ...args }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
      <calcite-button id="tooltip-trigger">
        Hover for tooltip
      </calcite-button>
      <calcite-tooltip
        reference-element="tooltip-trigger"
        open={args.open}
        placement={args.placement}
        offset-distance={args.offsetDistance}
        offset-skidding={args.offsetSkidding}
        close-on-click={args.closeOnClick}
      >
        {args.content}
      </calcite-tooltip>
    </div>
  );
};

const meta = {
  title: 'Calcite/Tooltip',
  component: CalciteTooltipComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: 'boolean',
      description: 'When true, the tooltip is displayed',
    },
    placement: {
      control: 'select',
      options: ['auto', 'top', 'right', 'bottom', 'left', 'top-start', 'top-end', 'right-start', 'right-end', 'bottom-start', 'bottom-end', 'left-start', 'left-end'],
      description: 'Determines where the tooltip will be positioned relative to the reference element',
    },
    offsetDistance: {
      control: 'number',
      description: 'Offset distance in pixels from the reference element',
    },
    offsetSkidding: {
      control: 'number',
      description: 'Offset skidding in pixels along the reference element',
    },
    closeOnClick: {
      control: 'boolean',
      description: 'When true, the tooltip closes when clicked',
    },
    content: {
      control: 'text',
      description: 'Tooltip content',
    },
  },
  args: {
    open: false,
    placement: 'auto',
    offsetDistance: 6,
    offsetSkidding: 0,
    closeOnClick: false,
    content: 'This is a helpful tooltip message',
  },
} satisfies Meta<typeof CalciteTooltipComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AlwaysVisible: Story = {
  args: {
    open: true,
    content: 'This tooltip is always visible',
  },
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '60px', padding: '60px' }}>
      <div>
        <calcite-button id="top-trigger">Top</calcite-button>
        <calcite-tooltip reference-element="top-trigger" placement="top" open>
          Top placement
        </calcite-tooltip>
      </div>
      
      <div>
        <calcite-button id="right-trigger">Right</calcite-button>
        <calcite-tooltip reference-element="right-trigger" placement="right" open>
          Right placement
        </calcite-tooltip>
      </div>
      
      <div>
        <calcite-button id="bottom-trigger">Bottom</calcite-button>
        <calcite-tooltip reference-element="bottom-trigger" placement="bottom" open>
          Bottom placement
        </calcite-tooltip>
      </div>
      
      <div>
        <calcite-button id="left-trigger">Left</calcite-button>
        <calcite-tooltip reference-element="left-trigger" placement="left" open>
          Left placement
        </calcite-tooltip>
      </div>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', padding: '40px' }}>
      <div>
        <calcite-icon icon="information" id="info-icon" scale="l" />
        <calcite-tooltip reference-element="info-icon" placement="top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <calcite-icon icon="lightbulb" scale="s" />
            Helpful information about this feature
          </div>
        </calcite-tooltip>
      </div>
      
      <div>
        <calcite-icon icon="exclamation-mark-triangle" id="warning-icon" scale="l" />
        <calcite-tooltip reference-element="warning-icon" placement="top">
          <div style={{ color: '#d4b22a' }}>
            <strong>Warning:</strong> This action cannot be undone
          </div>
        </calcite-tooltip>
      </div>
      
      <div>
        <calcite-icon icon="question" id="help-icon" scale="l" />
        <calcite-tooltip reference-element="help-icon" placement="top">
          Need help? Click here to open the documentation
        </calcite-tooltip>
      </div>
    </div>
  ),
};

export const RichContent: Story = {
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
      <calcite-button id="rich-trigger">Hover for rich tooltip</calcite-button>
      <calcite-tooltip reference-element="rich-trigger" placement="bottom">
        <div style={{ maxWidth: '200px' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>Feature Details</h4>
          <p style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
            This feature provides advanced functionality with multiple options.
          </p>
          <ul style={{ margin: '0', paddingLeft: '16px', fontSize: '12px' }}>
            <li>Option 1: Basic usage</li>
            <li>Option 2: Advanced settings</li>
            <li>Option 3: Expert mode</li>
          </ul>
        </div>
      </calcite-tooltip>
    </div>
  ),
};

export const InForm: Story = {
  render: () => (
    <div style={{ width: '300px', padding: '20px' }}>
      <calcite-label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          Email Address
          <calcite-icon icon="information" id="email-help" scale="s" />
        </div>
        <calcite-input type="email" placeholder="Enter your email" />
        <calcite-tooltip reference-element="email-help" placement="right">
          We'll never share your email with anyone else
        </calcite-tooltip>
      </calcite-label>
      
      <br /><br />
      
      <calcite-label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          Password
          <calcite-icon icon="question" id="password-help" scale="s" />
        </div>
        <calcite-input type="password" placeholder="Enter password" />
        <calcite-tooltip reference-element="password-help" placement="right">
          <div>
            Password must contain:
            <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '12px' }}>
              <li>At least 8 characters</li>
              <li>One uppercase letter</li>
              <li>One number</li>
            </ul>
          </div>
        </calcite-tooltip>
      </calcite-label>
    </div>
  ),
};