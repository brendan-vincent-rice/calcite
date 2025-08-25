import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteActionBarComponent = ({ ...args }: any) => {
  return React.createElement('div', { style: { height: '400px', display: 'flex' } },
    React.createElement('calcite-action-bar', {
      expanded: args.expanded,
      'expand-disabled': args.expandDisabled,
      layout: args.layout,
      'overflow-actions-disabled': args.overflowActionsDisabled,
      position: args.position,
      scale: args.scale,
    },
      React.createElement('calcite-action-group', null,
        React.createElement('calcite-action', { icon: 'home', text: 'Home', active: args.homeActive }),
        React.createElement('calcite-action', { icon: 'map', text: 'Map' }),
        React.createElement('calcite-action', { icon: 'dashboard', text: 'Dashboard' })
      ),
      React.createElement('calcite-action-group', null,
        React.createElement('calcite-action', { icon: 'layer', text: 'Layers', indicator: true }),
        React.createElement('calcite-action', { icon: 'analysis', text: 'Analysis' }),
        React.createElement('calcite-action', { icon: 'bookmark', text: 'Bookmarks' })
      ),
      React.createElement('calcite-action-group', { slot: 'actions-end' },
        React.createElement('calcite-action', { icon: 'gear', text: 'Settings' }),
        React.createElement('calcite-action', { icon: 'question', text: 'Help' })
      )
    ),
    React.createElement('div', {
      style: {
        flex: 1,
        padding: '20px',
        backgroundColor: '#f8f9fa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#666'
      }
    }, 'Main content area')
  );
};

const meta = {
  title: 'Calcite/Action Bar',
  component: CalciteActionBarComponent,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    expanded: {
      control: 'boolean',
      description: 'When true, the action bar is expanded showing text labels',
    },
    expandDisabled: {
      control: 'boolean',
      description: 'When true, the expand functionality is disabled',
    },
    layout: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Specifies the layout of the action bar',
    },
    overflowActionsDisabled: {
      control: 'boolean',
      description: 'When true, overflow actions are disabled',
    },
    position: {
      control: 'select',
      options: ['start', 'end'],
      description: 'Specifies the position of the action bar',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the action bar',
    },
    homeActive: {
      control: 'boolean',
      description: 'When true, the home action appears active',
    },
  },
  args: {
    expanded: false,
    expandDisabled: false,
    layout: 'vertical',
    overflowActionsDisabled: false,
    position: 'start',
    scale: 'm',
    homeActive: true,
  },
} satisfies Meta<typeof CalciteActionBarComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Expanded: Story = {
  args: {
    expanded: true,
  },
};

export const Layouts: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '32px' } },
      React.createElement('div', null,
        React.createElement('h4', null, 'Vertical Layout (Default)'),
        React.createElement('div', { style: { height: '300px', display: 'flex' } },
          React.createElement('calcite-action-bar', { layout: 'vertical' },
            React.createElement('calcite-action-group', null,
              React.createElement('calcite-action', { icon: 'home', text: 'Home', active: true }),
              React.createElement('calcite-action', { icon: 'map', text: 'Map' }),
              React.createElement('calcite-action', { icon: 'layer', text: 'Layers' })
            )
          )
        )
      ),
      React.createElement('div', null,
        React.createElement('h4', null, 'Horizontal Layout'),
        React.createElement('calcite-action-bar', { layout: 'horizontal' },
          React.createElement('calcite-action-group', null,
            React.createElement('calcite-action', { icon: 'home', text: 'Home', active: true }),
            React.createElement('calcite-action', { icon: 'map', text: 'Map' }),
            React.createElement('calcite-action', { icon: 'layer', text: 'Layers' })
          )
        )
      )
    )
  ),
};

export const Positions: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '32px' } },
      React.createElement('div', null,
        React.createElement('h4', null, 'Position: Start (Default)'),
        React.createElement('div', { style: { height: '250px', display: 'flex' } },
          React.createElement('calcite-action-bar', { position: 'start' },
            React.createElement('calcite-action-group', null,
              React.createElement('calcite-action', { icon: 'home', text: 'Home' }),
              React.createElement('calcite-action', { icon: 'map', text: 'Map' })
            )
          ),
          React.createElement('div', {
            style: {
              flex: 1,
              padding: '20px',
              backgroundColor: '#f0f0f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }
          }, 'Content')
        )
      ),
      React.createElement('div', null,
        React.createElement('h4', null, 'Position: End'),
        React.createElement('div', { style: { height: '250px', display: 'flex' } },
          React.createElement('div', {
            style: {
              flex: 1,
              padding: '20px',
              backgroundColor: '#f0f0f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }
          }, 'Content'),
          React.createElement('calcite-action-bar', { position: 'end' },
            React.createElement('calcite-action-group', null,
              React.createElement('calcite-action', { icon: 'home', text: 'Home' }),
              React.createElement('calcite-action', { icon: 'map', text: 'Map' })
            )
          )
        )
      )
    )
  ),
};

export const Scales: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', gap: '32px' } },
      React.createElement('div', null,
        React.createElement('h4', null, 'Small'),
        React.createElement('calcite-action-bar', { scale: 's', expanded: true },
          React.createElement('calcite-action-group', null,
            React.createElement('calcite-action', { icon: 'home', text: 'Home' }),
            React.createElement('calcite-action', { icon: 'map', text: 'Map' })
          )
        )
      ),
      React.createElement('div', null,
        React.createElement('h4', null, 'Medium'),
        React.createElement('calcite-action-bar', { scale: 'm', expanded: true },
          React.createElement('calcite-action-group', null,
            React.createElement('calcite-action', { icon: 'home', text: 'Home' }),
            React.createElement('calcite-action', { icon: 'map', text: 'Map' })
          )
        )
      ),
      React.createElement('div', null,
        React.createElement('h4', null, 'Large'),
        React.createElement('calcite-action-bar', { scale: 'l', expanded: true },
          React.createElement('calcite-action-group', null,
            React.createElement('calcite-action', { icon: 'home', text: 'Home' }),
            React.createElement('calcite-action', { icon: 'map', text: 'Map' })
          )
        )
      )
    )
  ),
};

export const WithOverflow: Story = {
  render: () => (
    React.createElement('div', { style: { height: '300px', display: 'flex' } },
      React.createElement('calcite-action-bar', null,
        React.createElement('calcite-action-group', null,
          React.createElement('calcite-action', { icon: 'home', text: 'Home', active: true }),
          React.createElement('calcite-action', { icon: 'map', text: 'Map' }),
          React.createElement('calcite-action', { icon: 'layer', text: 'Layers' }),
          React.createElement('calcite-action', { icon: 'dashboard', text: 'Dashboard' }),
          React.createElement('calcite-action', { icon: 'analysis', text: 'Analysis' }),
          React.createElement('calcite-action', { icon: 'bookmark', text: 'Bookmarks' }),
          React.createElement('calcite-action', { icon: 'feature-details', text: 'Details' }),
          React.createElement('calcite-action', { icon: 'table', text: 'Table' }),
          React.createElement('calcite-action', { icon: 'graph-time-series', text: 'Charts' }),
          React.createElement('calcite-action', { icon: 'report', text: 'Reports' })
        )
      )
    )
  ),
};

export const RealWorldExample: Story = {
  render: () => (
    React.createElement('div', { style: { height: '500px', display: 'flex' } },
      React.createElement('calcite-action-bar', null,
        React.createElement('calcite-action-group', null,
          React.createElement('calcite-action', { icon: 'home', text: 'Home', active: true }),
          React.createElement('calcite-action', { icon: 'map', text: 'Map View' }),
          React.createElement('calcite-action', { icon: 'dashboard', text: 'Dashboard' })
        ),
        React.createElement('calcite-action-group', null,
          React.createElement('calcite-action', { icon: 'layer', text: 'Layers', indicator: true }),
          React.createElement('calcite-action', { icon: 'feature-layer', text: 'Features' }),
          React.createElement('calcite-action', { icon: 'analysis', text: 'Analysis Tools' }),
          React.createElement('calcite-action', { icon: 'bookmark', text: 'Bookmarks' })
        ),
        React.createElement('calcite-action-group', null,
          React.createElement('calcite-action', { icon: 'measure', text: 'Measurement' }),
          React.createElement('calcite-action', { icon: 'print', text: 'Print' }),
          React.createElement('calcite-action', { icon: 'share', text: 'Share' })
        ),
        React.createElement('calcite-action-group', { slot: 'actions-end' },
          React.createElement('calcite-action', { icon: 'gear', text: 'Settings' }),
          React.createElement('calcite-action', { icon: 'question', text: 'Help & Support' }),
          React.createElement('calcite-action', { icon: 'user', text: 'User Profile' })
        )
      ),
      React.createElement('div', {
        style: {
          flex: 1,
          padding: '24px',
          backgroundColor: '#f8f9fa',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }
      },
        React.createElement('h2', { style: { margin: 0, color: '#2b2b2b' } }, 'GIS Application'),
        React.createElement('p', { style: { margin: 0, color: '#666' } }, 'This demonstrates a typical GIS application layout with an action bar containing navigation, tools, and utility actions. The action bar can be expanded to show text labels or collapsed to save space.'),
        React.createElement('div', {
          style: {
            flex: 1,
            backgroundColor: '#fff',
            border: '1px solid #ddd',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#999'
          }
        }, 'Map or Main Content Area')
      )
    )
  ),
};