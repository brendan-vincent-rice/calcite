import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteLoaderComponent = ({ ...args }: any) => {
  return React.createElement('calcite-loader', {
    active: args.active,
    inline: args.inline,
    scale: args.scale,
    type: args.type,
    label: args.label,
  });
};

const meta = {
  title: 'Calcite/Loader',
  component: CalciteLoaderComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    active: {
      control: 'boolean',
      description: 'When true, the loader is displayed',
    },
    inline: {
      control: 'boolean',
      description: 'When true, the loader will be inline instead of a block element',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the loader',
    },
    type: {
      control: 'select',
      options: ['indeterminate', 'determinate'],
      description: 'Specifies the type of loader',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the loader',
    },
  },
  args: {
    active: true,
    inline: false,
    scale: 'm',
    type: 'indeterminate',
    label: 'Loading',
  },
} satisfies Meta<typeof CalciteLoaderComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Scales: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '32px', alignItems: 'center' }
  }, [
    React.createElement('div', { key: 's', style: { textAlign: 'center' } }, [
      React.createElement('calcite-loader', { key: 'loader', active: true, scale: 's' }),
      React.createElement('div', { key: 'label', style: { marginTop: '8px', fontSize: '12px' } }, 'Small')
    ]),
    React.createElement('div', { key: 'm', style: { textAlign: 'center' } }, [
      React.createElement('calcite-loader', { key: 'loader', active: true, scale: 'm' }),
      React.createElement('div', { key: 'label', style: { marginTop: '8px', fontSize: '12px' } }, 'Medium')
    ]),
    React.createElement('div', { key: 'l', style: { textAlign: 'center' } }, [
      React.createElement('calcite-loader', { key: 'loader', active: true, scale: 'l' }),
      React.createElement('div', { key: 'label', style: { marginTop: '8px', fontSize: '12px' } }, 'Large')
    ])
  ]),
};

export const Inline: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', gap: '8px' }
  }, [
    React.createElement('span', { key: 'text' }, 'Loading content'),
    React.createElement('calcite-loader', { key: 'loader', active: true, inline: true, scale: 's' })
  ]),
};

export const InContext: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }
  }, [
    React.createElement('calcite-card', { key: 'card' }, [
      React.createElement('div', { key: 'title', slot: 'title' }, 'Loading Card'),
      React.createElement('div', { 
        key: 'subtitle', 
        slot: 'subtitle', 
        style: { display: 'flex', alignItems: 'center', gap: '8px' } 
      }, [
        React.createElement('calcite-loader', { key: 'loader', active: true, inline: true, scale: 's' }),
        React.createElement('span', { key: 'text' }, 'Fetching data...')
      ])
    ]),
    React.createElement('calcite-button', { key: 'button', loading: true }, 'Loading Button'),
    React.createElement('div', {
      key: 'container',
      style: { 
        position: 'relative', 
        height: '100px', 
        backgroundColor: '#f3f3f3', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        borderRadius: '4px'
      }
    }, React.createElement('calcite-loader', { key: 'loader', active: true }))
  ]),
};