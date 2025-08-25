import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteInputComponent = ({ ...args }: any) => {
  return React.createElement('calcite-input', {
    type: args.type,
    value: args.value,
    placeholder: args.placeholder,
    label: args.label,
    scale: args.scale,
    status: args.status,
    disabled: args.disabled,
    readonly: args.readonly,
    required: args.required,
    loading: args.loading,
    clearable: args.clearable,
    icon: args.icon,
    'prefix-text': args.prefixText,
    'suffix-text': args.suffixText,
    min: args.min,
    max: args.max,
    step: args.step,
    'validation-message': args.validationMessage,
    'validation-icon': args.validationIcon,
  });
};

const meta = {
  title: 'Calcite/Input',
  component: CalciteInputComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'tel', 'number', 'search', 'file', 'url'],
      description: 'Specifies the type of input',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the input',
    },
    status: {
      control: 'select',
      options: ['idle', 'valid', 'invalid'],
      description: 'Specifies the validation status',
    },
    value: {
      control: 'text',
      description: 'The input value',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the input',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    readonly: {
      control: 'boolean',
      description: 'When true, the input is read-only',
    },
    required: {
      control: 'boolean',
      description: 'When true, the input is required',
    },
    loading: {
      control: 'boolean',
      description: 'When true, content is waiting to be loaded',
    },
    clearable: {
      control: 'boolean',
      description: 'When true, a clear button is displayed when there is a value',
    },
    icon: {
      control: 'text',
      description: 'Specifies an icon to display',
    },
    prefixText: {
      control: 'text',
      description: 'Text to display before the input value',
    },
    suffixText: {
      control: 'text',
      description: 'Text to display after the input value',
    },
    validationMessage: {
      control: 'text',
      description: 'Specifies validation message text',
    },
  },
  args: {
    type: 'text',
    scale: 'm',
    status: 'idle',
    placeholder: 'Enter text...',
    disabled: false,
    readonly: false,
    required: false,
    loading: false,
    clearable: false,
  },
} satisfies Meta<typeof CalciteInputComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const Types: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' } }, 
      React.createElement('calcite-input', { type: 'text', placeholder: 'Text input' }),
      React.createElement('calcite-input', { type: 'password', placeholder: 'Password input' }),
      React.createElement('calcite-input', { type: 'email', placeholder: 'Email input' }),
      React.createElement('calcite-input', { type: 'number', placeholder: 'Number input' }),
      React.createElement('calcite-input', { type: 'search', placeholder: 'Search input' }),
      React.createElement('calcite-input', { type: 'url', placeholder: 'URL input' })
    )
  ),
};

export const Scales: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' } },
      React.createElement('calcite-input', { scale: 's', placeholder: 'Small input' }),
      React.createElement('calcite-input', { scale: 'm', placeholder: 'Medium input' }),
      React.createElement('calcite-input', { scale: 'l', placeholder: 'Large input' })
    )
  ),
};

export const ValidationStates: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' } },
      React.createElement('calcite-input', { status: 'idle', placeholder: 'Idle state' }),
      React.createElement('calcite-input', { status: 'valid', value: 'Valid input', 'validation-message': 'This input is valid' }),
      React.createElement('calcite-input', { status: 'invalid', value: 'Invalid input', 'validation-message': 'This input is invalid' })
    )
  ),
};

export const WithIcons: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' } },
      React.createElement('calcite-input', { icon: 'search', placeholder: 'Search with icon' }),
      React.createElement('calcite-input', { icon: 'user', placeholder: 'User input' }),
      React.createElement('calcite-input', { icon: 'mail', placeholder: 'Email input' })
    )
  ),
};

export const WithPrefixSuffix: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' } },
      React.createElement('calcite-input', { 'prefix-text': '$', placeholder: '0.00', type: 'number' }),
      React.createElement('calcite-input', { 'suffix-text': 'USD', placeholder: 'Amount', type: 'number' }),
      React.createElement('calcite-input', { 'prefix-text': 'https://', 'suffix-text': '.com', placeholder: 'example' })
    )
  ),
};

export const Clearable: Story = {
  args: {
    value: 'Clear this text',
    clearable: true,
  },
};

export const Loading: Story = {
  args: {
    placeholder: 'Loading...',
    loading: true,
  },
};

export const Disabled: Story = {
  args: {
    value: 'Disabled input',
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    value: 'Read-only input',
    readonly: true,
  },
};