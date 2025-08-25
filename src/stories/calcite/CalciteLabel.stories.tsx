// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteLabelComponent = ({ ...args }) => {
  return (
    <calcite-label
      layout={args.layout}
      scale={args.scale}
      status={args.status}
      for={args.for}
      required={args.required}
      disabled={args.disabled}
    >
      {args.labelText}
      {args.showInput && (
        <calcite-input 
          placeholder={args.inputPlaceholder}
          type={args.inputType}
          status={args.status}
          disabled={args.disabled}
        />
      )}
      {args.showTextArea && (
        <calcite-text-area 
          placeholder={args.textAreaPlaceholder}
          status={args.status}
          disabled={args.disabled}
        />
      )}
      {args.showSelect && (
        <calcite-select disabled={args.disabled}>
          <calcite-option>Option 1</calcite-option>
          <calcite-option>Option 2</calcite-option>
          <calcite-option>Option 3</calcite-option>
        </calcite-select>
      )}
    </calcite-label>
  );
};

const meta = {
  title: 'Calcite/Label',
  component: CalciteLabelComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    layout: {
      control: 'select',
      options: ['default', 'inline', 'inline-space-between'],
      description: 'Defines the layout of the label',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the label',
    },
    status: {
      control: 'select',
      options: ['idle', 'valid', 'invalid'],
      description: 'Specifies the validation status',
    },
    required: {
      control: 'boolean',
      description: 'When true, shows required indicator',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, the label and child components are disabled',
    },
    labelText: {
      control: 'text',
      description: 'Label text content',
    },
    showInput: {
      control: 'boolean',
      description: 'Show input field',
    },
    showTextArea: {
      control: 'boolean',
      description: 'Show textarea field',
    },
    showSelect: {
      control: 'boolean',
      description: 'Show select dropdown',
    },
    inputPlaceholder: {
      control: 'text',
      description: 'Input placeholder text',
    },
    textAreaPlaceholder: {
      control: 'text',
      description: 'Textarea placeholder text',
    },
    inputType: {
      control: 'select',
      options: ['text', 'email', 'password', 'number'],
      description: 'Input type',
    },
    for: {
      control: 'text',
      description: 'Associated form control ID',
    },
  },
  args: {
    layout: 'default',
    scale: 'm',
    status: 'idle',
    required: false,
    disabled: false,
    labelText: 'Label Text',
    showInput: true,
    showTextArea: false,
    showSelect: false,
    inputPlaceholder: 'Enter value...',
    textAreaPlaceholder: 'Enter message...',
    inputType: 'text',
  },
} satisfies Meta<typeof CalciteLabelComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTextArea: Story = {
  args: {
    labelText: 'Message',
    showInput: false,
    showTextArea: true,
    textAreaPlaceholder: 'Enter your message here...',
  },
};

export const WithSelect: Story = {
  args: {
    labelText: 'Choose Option',
    showInput: false,
    showSelect: true,
  },
};

export const Layouts: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <div>
        <h4>Default Layout</h4>
        <calcite-label>
          Email Address
          <calcite-input type="email" placeholder="Enter your email" />
        </calcite-label>
      </div>
      
      <div>
        <h4>Inline Layout</h4>
        <calcite-label layout="inline">
          Subscribe to newsletter
          <calcite-checkbox />
        </calcite-label>
      </div>
      
      <div>
        <h4>Inline Space Between</h4>
        <calcite-label layout="inline-space-between">
          Enable notifications
          <calcite-switch />
        </calcite-label>
      </div>
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <calcite-label required>
        First Name
        <calcite-input placeholder="Enter your first name" />
      </calcite-label>
      
      <calcite-label required>
        Last Name
        <calcite-input placeholder="Enter your last name" />
      </calcite-label>
      
      <calcite-label>
        Email Address
        <calcite-input type="email" placeholder="Enter your email" />
      </calcite-label>
      
      <calcite-label>
        Phone Number
        <calcite-input type="tel" placeholder="Enter your phone number" />
      </calcite-label>
      
      <calcite-label>
        Country
        <calcite-select>
          <calcite-option>United States</calcite-option>
          <calcite-option>Canada</calcite-option>
          <calcite-option>United Kingdom</calcite-option>
          <calcite-option>Australia</calcite-option>
        </calcite-select>
      </calcite-label>
      
      <calcite-label>
        Additional Comments
        <calcite-text-area placeholder="Any additional information..." rows={4} />
      </calcite-label>
      
      <calcite-label layout="inline">
        <calcite-checkbox />
        I agree to the terms and conditions
      </calcite-label>
    </div>
  ),
};

export const ValidationStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <calcite-label status="valid">
        Valid Field
        <calcite-input value="Valid input" status="valid" />
      </calcite-label>
      
      <calcite-label status="invalid" required>
        Invalid Field
        <calcite-input value="Invalid input" status="invalid" />
      </calcite-label>
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <calcite-label scale="s">
        Small Label
        <calcite-input scale="s" placeholder="Small input" />
      </calcite-label>
      
      <calcite-label scale="m">
        Medium Label
        <calcite-input scale="m" placeholder="Medium input" />
      </calcite-label>
      
      <calcite-label scale="l">
        Large Label
        <calcite-input scale="l" placeholder="Large input" />
      </calcite-label>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    labelText: 'Disabled Field',
    disabled: true,
    inputPlaceholder: 'This field is disabled',
  },
};