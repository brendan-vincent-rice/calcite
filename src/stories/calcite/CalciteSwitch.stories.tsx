import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteSwitchComponent = ({ ...args }: any) => {
  return React.createElement('calcite-switch', {
    checked: args.checked,
    disabled: args.disabled,
    scale: args.scale,
  }, args.children);
};

const meta = {
  title: 'Calcite/Switch',
  component: CalciteSwitchComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'When true, the switch is checked (on)',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the switch',
    },
    children: {
      control: 'text',
      description: 'Switch label text',
    },
  },
  args: {
    checked: false,
    disabled: false,
    scale: 'm',
    children: 'Enable feature',
  },
} satisfies Meta<typeof CalciteSwitchComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '12px' }
  }, [
    React.createElement('calcite-switch', { key: 'off' }, 'Switch off'),
    React.createElement('calcite-switch', { key: 'on', checked: true }, 'Switch on'),
    React.createElement('calcite-switch', { key: 'disabled-off', disabled: true }, 'Disabled off'),
    React.createElement('calcite-switch', { key: 'disabled-on', checked: true, disabled: true }, 'Disabled on')
  ]),
};

export const Scales: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '12px' }
  }, [
    React.createElement('calcite-switch', { key: 's', scale: 's' }, 'Small switch'),
    React.createElement('calcite-switch', { key: 'm', scale: 'm' }, 'Medium switch'),
    React.createElement('calcite-switch', { key: 'l', scale: 'l' }, 'Large switch')
  ]),
};