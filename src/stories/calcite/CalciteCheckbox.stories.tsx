// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteCheckboxComponent = ({ ...args }) => {
  return (
    <calcite-checkbox
      checked={args.checked}
      disabled={args.disabled}
      indeterminate={args.indeterminate}
      scale={args.scale}
      status={args.status}
      validation-message={args.validationMessage}
      validation-icon={args.validationIcon}
    >
      {args.children}
    </calcite-checkbox>
  );
};

const meta = {
  title: 'Calcite/Checkbox',
  component: CalciteCheckboxComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'When true, the checkbox is checked',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    indeterminate: {
      control: 'boolean',
      description: 'When true, the checkbox is in an indeterminate state',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the checkbox',
    },
    status: {
      control: 'select',
      options: ['idle', 'valid', 'invalid'],
      description: 'Specifies the validation status',
    },
    children: {
      control: 'text',
      description: 'Checkbox label text',
    },
    validationMessage: {
      control: 'text',
      description: 'Validation message text',
    },
  },
  args: {
    checked: false,
    disabled: false,
    indeterminate: false,
    scale: 'm',
    status: 'idle',
    children: 'Checkbox label',
  },
} satisfies Meta<typeof CalciteCheckboxComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <calcite-checkbox>Unchecked</calcite-checkbox>
      <calcite-checkbox checked>Checked</calcite-checkbox>
      <calcite-checkbox indeterminate>Indeterminate</calcite-checkbox>
      <calcite-checkbox disabled>Disabled</calcite-checkbox>
      <calcite-checkbox checked disabled>Checked & Disabled</calcite-checkbox>
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <calcite-checkbox scale="s">Small checkbox</calcite-checkbox>
      <calcite-checkbox scale="m">Medium checkbox</calcite-checkbox>
      <calcite-checkbox scale="l">Large checkbox</calcite-checkbox>
    </div>
  ),
};

export const ValidationStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <calcite-checkbox status="valid" checked validation-message="This selection is valid">
        Valid checkbox
      </calcite-checkbox>
      <calcite-checkbox status="invalid" validation-message="This selection is required">
        Invalid checkbox
      </calcite-checkbox>
    </div>
  ),
};