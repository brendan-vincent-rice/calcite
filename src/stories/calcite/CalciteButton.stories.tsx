import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteButtonComponent = ({ ...args }: any) => {
  return React.createElement('calcite-button', {
    appearance: args.appearance,
    kind: args.kind,
    scale: args.scale,
    width: args.width,
    loading: args.loading,
    disabled: args.disabled,
    href: args.href,
    target: args.target,
    rel: args.rel,
    download: args.download,
    'icon-start': args.iconStart,
    'icon-end': args.iconEnd,
    alignment: args.alignment,
    form: args.form,
    name: args.name,
    type: args.type,
    value: args.value,
  }, args.children);
};

const meta = {
  title: 'Calcite/Button',
  component: CalciteButtonComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['solid', 'outline', 'outline-fill', 'transparent'],
      description: 'Specifies the appearance style of the button',
    },
    kind: {
      control: 'select',
      options: ['brand', 'danger', 'info', 'inverse', 'neutral', 'success', 'warning'],
      description: 'Specifies the kind of button',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the button',
    },
    width: {
      control: 'select',
      options: ['auto', 'half', 'full'],
      description: 'Specifies the width of the button',
    },
    loading: {
      control: 'boolean',
      description: 'When true, content is waiting to be loaded',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    alignment: {
      control: 'select',
      options: ['start', 'end', 'center', 'space-between', 'icon-start-space-between', 'icon-end-space-between'],
      description: 'Specifies the alignment of the button\'s contents',
    },
    iconStart: {
      control: 'text',
      description: 'Specifies an icon to display at the start of the button',
    },
    iconEnd: {
      control: 'text',
      description: 'Specifies an icon to display at the end of the button',
    },
    children: {
      control: 'text',
      description: 'Button text content',
    },
  },
  args: {
    children: 'Button',
    appearance: 'solid',
    kind: 'brand',
    scale: 'm',
    width: 'auto',
    loading: false,
    disabled: false,
  },
} satisfies Meta<typeof CalciteButtonComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default Button',
  },
};

export const Appearances: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {React.createElement('calcite-button', { appearance: 'solid' }, 'Solid')}
      {React.createElement('calcite-button', { appearance: 'outline' }, 'Outline')}
      {React.createElement('calcite-button', { appearance: 'outline-fill' }, 'Outline Fill')}
      {React.createElement('calcite-button', { appearance: 'transparent' }, 'Transparent')}
    </div>
  ),
};

export const Kinds: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {React.createElement('calcite-button', { kind: 'brand' }, 'Brand')}
      {React.createElement('calcite-button', { kind: 'danger' }, 'Danger')}
      {React.createElement('calcite-button', { kind: 'info' }, 'Info')}
      {React.createElement('calcite-button', { kind: 'inverse' }, 'Inverse')}
      {React.createElement('calcite-button', { kind: 'neutral' }, 'Neutral')}
      {React.createElement('calcite-button', { kind: 'success' }, 'Success')}
      {React.createElement('calcite-button', { kind: 'warning' }, 'Warning')}
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      {React.createElement('calcite-button', { scale: 's' }, 'Small')}
      {React.createElement('calcite-button', { scale: 'm' }, 'Medium')}
      {React.createElement('calcite-button', { scale: 'l' }, 'Large')}
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {React.createElement('calcite-button', { 'icon-start': 'plus' }, 'Add Item')}
      {React.createElement('calcite-button', { 'icon-end': 'chevron-right' }, 'Next')}
      {React.createElement('calcite-button', { 'icon-start': 'trash', kind: 'danger' }, 'Delete')}
    </div>
  ),
};

export const Loading: Story = {
  args: {
    children: 'Loading Button',
    loading: true,
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    children: 'Full Width Button',
    width: 'full',
  },
};