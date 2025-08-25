import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteTextAreaComponent = ({ ...args }: any) => {
  return React.createElement('calcite-text-area', {
    value: args.value,
    placeholder: args.placeholder,
    scale: args.scale,
    status: args.status,
    disabled: args.disabled,
    readonly: args.readonly,
    required: args.required,
    resize: args.resize,
    rows: args.rows,
    columns: args.columns,
    'max-length': args.maxLength,
    'validation-message': args.validationMessage,
  });
};

const meta = {
  title: 'Calcite/TextArea',
  component: CalciteTextAreaComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'The text area value',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the text area',
    },
    status: {
      control: 'select',
      options: ['idle', 'valid', 'invalid'],
      description: 'Specifies the validation status',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    readonly: {
      control: 'boolean',
      description: 'When true, the text area is read-only',
    },
    required: {
      control: 'boolean',
      description: 'When true, the text area is required',
    },
    resize: {
      control: 'select',
      options: ['both', 'horizontal', 'vertical', 'none'],
      description: 'Specifies the resize behavior',
    },
    rows: {
      control: 'number',
      description: 'Number of visible text lines',
    },
    columns: {
      control: 'number',
      description: 'Average character width',
    },
    maxLength: {
      control: 'number',
      description: 'Maximum number of characters',
    },
    validationMessage: {
      control: 'text',
      description: 'Validation message text',
    },
  },
  args: {
    placeholder: 'Enter your message...',
    scale: 'm',
    status: 'idle',
    disabled: false,
    readonly: false,
    required: false,
    resize: 'both',
    rows: 4,
  },
} satisfies Meta<typeof CalciteTextAreaComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: {
    value: 'This is some sample text in the textarea. It demonstrates how content appears when there is a value present.',
  },
};

export const Scales: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }
  }, [
    React.createElement('div', { key: 'small' }, [
      React.createElement('h4', { key: 'title' }, 'Small'),
      React.createElement('calcite-text-area', { key: 'textarea', scale: 's', placeholder: 'Small text area', rows: 3 })
    ]),
    React.createElement('div', { key: 'medium' }, [
      React.createElement('h4', { key: 'title' }, 'Medium'),
      React.createElement('calcite-text-area', { key: 'textarea', scale: 'm', placeholder: 'Medium text area', rows: 3 })
    ]),
    React.createElement('div', { key: 'large' }, [
      React.createElement('h4', { key: 'title' }, 'Large'),
      React.createElement('calcite-text-area', { key: 'textarea', scale: 'l', placeholder: 'Large text area', rows: 3 })
    ])
  ]),
};

export const ValidationStates: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }
  }, [
    React.createElement('calcite-text-area', {
      key: 'valid',
      status: 'valid',
      value: 'This text is valid',
      'validation-message': 'Input is valid'
    }),
    React.createElement('calcite-text-area', {
      key: 'invalid',
      status: 'invalid',
      value: 'This text has an error',
      'validation-message': 'Please enter a valid message'
    })
  ]),
};

export const ResizeBehavior: Story = {
  render: () => React.createElement('div', {
    style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '600px' }
  }, [
    React.createElement('div', { key: 'both' }, [
      React.createElement('h4', { key: 'title' }, 'Resize Both'),
      React.createElement('calcite-text-area', { key: 'textarea', resize: 'both', placeholder: 'Can resize both directions' })
    ]),
    React.createElement('div', { key: 'vertical' }, [
      React.createElement('h4', { key: 'title' }, 'Resize Vertical'),
      React.createElement('calcite-text-area', { key: 'textarea', resize: 'vertical', placeholder: 'Can resize vertically only' })
    ]),
    React.createElement('div', { key: 'horizontal' }, [
      React.createElement('h4', { key: 'title' }, 'Resize Horizontal'),
      React.createElement('calcite-text-area', { key: 'textarea', resize: 'horizontal', placeholder: 'Can resize horizontally only' })
    ]),
    React.createElement('div', { key: 'none' }, [
      React.createElement('h4', { key: 'title' }, 'No Resize'),
      React.createElement('calcite-text-area', { key: 'textarea', resize: 'none', placeholder: 'Cannot resize' })
    ])
  ]),
};

export const WithCharacterLimit: Story = {
  args: {
    maxLength: 100,
    placeholder: 'Enter up to 100 characters...',
    value: 'This text area has a character limit of 100 characters.',
  },
};

export const States: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }
  }, [
    React.createElement('calcite-text-area', { key: 'default', placeholder: 'Default state' }),
    React.createElement('calcite-text-area', { key: 'disabled', value: 'Disabled state', disabled: true }),
    React.createElement('calcite-text-area', { key: 'readonly', value: 'Read-only state', readonly: true }),
    React.createElement('calcite-text-area', { key: 'required', placeholder: 'Required field', required: true })
  ]),
};