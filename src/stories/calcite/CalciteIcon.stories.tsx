import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteIconComponent = ({ ...args }: any) => {
  return React.createElement('calcite-icon', {
    icon: args.icon,
    scale: args.scale,
    'flip-rtl': args.flipRtl,
    'text-label': args.textLabel,
  });
};

const meta = {
  title: 'Calcite/Icon',
  component: CalciteIconComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'The icon to display',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the icon',
    },
    flipRtl: {
      control: 'boolean',
      description: 'When true, the icon will be flipped when the element direction is right-to-left',
    },
    textLabel: {
      control: 'text',
      description: 'Accessible label for the icon',
    },
  },
  args: {
    icon: 'home',
    scale: 'm',
    flipRtl: false,
  },
} satisfies Meta<typeof CalciteIconComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Scales: Story = {
  render: () => React.createElement('div', { 
    style: { display: 'flex', gap: '16px', alignItems: 'center' } 
  }, [
    React.createElement('calcite-icon', { key: 's', icon: 'home', scale: 's', 'text-label': 'Small home icon' }),
    React.createElement('calcite-icon', { key: 'm', icon: 'home', scale: 'm', 'text-label': 'Medium home icon' }),
    React.createElement('calcite-icon', { key: 'l', icon: 'home', scale: 'l', 'text-label': 'Large home icon' })
  ]),
};

export const CommonIcons: Story = {
  render: () => React.createElement('div', {
    style: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px', padding: '16px' }
  }, [
    React.createElement('div', { key: 'home', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'home', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'home')
    ]),
    React.createElement('div', { key: 'user', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'user', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'user')
    ]),
    React.createElement('div', { key: 'settings', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'settings', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'settings')
    ]),
    React.createElement('div', { key: 'search', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'search', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'search')
    ]),
    React.createElement('div', { key: 'plus', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'plus', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'plus')
    ]),
    React.createElement('div', { key: 'minus', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'minus', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'minus')
    ]),
    React.createElement('div', { key: 'x', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'x', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'x')
    ]),
    React.createElement('div', { key: 'check', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'check', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'check')
    ]),
    React.createElement('div', { key: 'chevron-left', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'chevron-left', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'chevron-left')
    ]),
    React.createElement('div', { key: 'chevron-right', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'chevron-right', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'chevron-right')
    ]),
    React.createElement('div', { key: 'chevron-up', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'chevron-up', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'chevron-up')
    ]),
    React.createElement('div', { key: 'chevron-down', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'chevron-down', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'chevron-down')
    ]),
    React.createElement('div', { key: 'information', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'information', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'information')
    ]),
    React.createElement('div', { key: 'warning', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'exclamation-mark-triangle', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'warning')
    ]),
    React.createElement('div', { key: 'error', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'x-octagon', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'error')
    ]),
    React.createElement('div', { key: 'success', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'check-circle', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'success')
    ]),
    React.createElement('div', { key: 'trash', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'trash', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'trash')
    ]),
    React.createElement('div', { key: 'pencil', style: { textAlign: 'center' } }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'pencil', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'pencil')
    ])
  ]),
};

export const FlipRtl: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '16px', alignItems: 'center' }
  }, [
    React.createElement('div', { key: 'normal' }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'chevron-right', scale: 'l' }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'Normal')
    ]),
    React.createElement('div', { key: 'rtl', dir: 'rtl' }, [
      React.createElement('calcite-icon', { key: 'icon', icon: 'chevron-right', scale: 'l', 'flip-rtl': true }),
      React.createElement('div', { key: 'text', style: { fontSize: '12px', marginTop: '4px' } }, 'RTL Flipped')
    ])
  ]),
};