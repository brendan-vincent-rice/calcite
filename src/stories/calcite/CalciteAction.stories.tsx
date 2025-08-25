import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteActionComponent = ({ ...args }: any) => {
  return React.createElement('calcite-action', {
    active: args.active,
    compact: args.compact,
    disabled: args.disabled,
    icon: args.icon,
    indicator: args.indicator,
    label: args.label,
    loading: args.loading,
    scale: args.scale,
    text: args.text,
    'text-enabled': args.textEnabled,
    alignment: args.alignment,
  });
};

const meta = {
  title: 'Calcite/Action',
  component: CalciteActionComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    active: {
      control: 'boolean',
      description: 'When true, the action appears pressed/active',
    },
    compact: {
      control: 'boolean',
      description: 'When true, the action is compact without internal spacing',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    icon: {
      control: 'text',
      description: 'The icon to display',
    },
    indicator: {
      control: 'boolean',
      description: 'When true, displays an indicator dot',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the action',
    },
    loading: {
      control: 'boolean',
      description: 'When true, content is waiting to be loaded',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the action',
    },
    text: {
      control: 'text',
      description: 'Text content for the action',
    },
    textEnabled: {
      control: 'boolean',
      description: 'When true, displays the text content',
    },
    alignment: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'Specifies the alignment of the action content',
    },
  },
  args: {
    active: false,
    compact: false,
    disabled: false,
    icon: 'home',
    indicator: false,
    label: 'Home action',
    loading: false,
    scale: 'm',
    text: 'Home',
    textEnabled: false,
    alignment: 'center',
  },
} satisfies Meta<typeof CalciteActionComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithText: Story = {
  args: {
    textEnabled: true,
    icon: 'plus',
    text: 'Add Item',
    label: 'Add new item',
  },
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      {React.createElement('calcite-action', { icon: 'home', text: 'Default', 'text-enabled': true })}
      {React.createElement('calcite-action', { icon: 'home', text: 'Active', 'text-enabled': true, active: true })}
      {React.createElement('calcite-action', { icon: 'home', text: 'Disabled', 'text-enabled': true, disabled: true })}
      {React.createElement('calcite-action', { icon: 'home', text: 'Loading', 'text-enabled': true, loading: true })}
    </div>
  ),
};

export const WithIndicator: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      {React.createElement('calcite-action', { icon: 'bell', text: 'Notifications', 'text-enabled': true, indicator: true })}
      {React.createElement('calcite-action', { icon: 'mail', text: 'Messages', 'text-enabled': true, indicator: true })}
      {React.createElement('calcite-action', { icon: 'user', text: 'Profile', 'text-enabled': true })}
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      {React.createElement('calcite-action', { icon: 'home', scale: 's', text: 'Small', 'text-enabled': true })}
      {React.createElement('calcite-action', { icon: 'home', scale: 'm', text: 'Medium', 'text-enabled': true })}
      {React.createElement('calcite-action', { icon: 'home', scale: 'l', text: 'Large', 'text-enabled': true })}
    </div>
  ),
};

export const Compact: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px' }}>
      {React.createElement('calcite-action', { icon: 'gear', text: 'Normal', 'text-enabled': true })}
      {React.createElement('calcite-action', { icon: 'gear', text: 'Compact', 'text-enabled': true, compact: true })}
    </div>
  ),
};

export const IconsOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '4px' }}>
      {React.createElement('calcite-action', { icon: 'home', label: 'Home' })}
      {React.createElement('calcite-action', { icon: 'user', label: 'Profile' })}
      {React.createElement('calcite-action', { icon: 'gear', label: 'Settings' })}
      {React.createElement('calcite-action', { icon: 'information', label: 'Help' })}
      {React.createElement('calcite-action', { icon: 'sign-out', label: 'Sign Out' })}
    </div>
  ),
};