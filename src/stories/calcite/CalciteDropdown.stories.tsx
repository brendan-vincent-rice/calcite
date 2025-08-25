import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteDropdownComponent = ({ ...args }: any) => {
  const children: any[] = [
    React.createElement('calcite-button', {
      key: 'trigger',
      slot: 'trigger',
      appearance: 'outline',
      'icon-end': 'chevron-down'
    }, args.triggerText)
  ];

  if (args.showGroups) {
    children.push(
      React.createElement('calcite-dropdown-group', {
        key: 'group1',
        'selection-mode': 'single'
      }, 
        React.createElement('calcite-dropdown-item', { key: 'g1i1' }, 'Group 1 - Item 1'),
        React.createElement('calcite-dropdown-item', { key: 'g1i2' }, 'Group 1 - Item 2')
      ),
      React.createElement('calcite-dropdown-group', {
        key: 'group2',
        'selection-mode': 'multiple'
      },
        React.createElement('calcite-dropdown-item', { key: 'g2i1' }, 'Group 2 - Item 1'),
        React.createElement('calcite-dropdown-item', { key: 'g2i2' }, 'Group 2 - Item 2'),
        React.createElement('calcite-dropdown-item', { key: 'g2i3' }, 'Group 2 - Item 3')
      )
    );
  } else {
    children.push(
      React.createElement('calcite-dropdown-item', { key: 'home', 'icon-start': 'home' }, 'Home'),
      React.createElement('calcite-dropdown-item', { key: 'user', 'icon-start': 'user' }, 'Profile'),
      React.createElement('calcite-dropdown-item', { key: 'settings', 'icon-start': 'settings' }, 'Settings'),
      React.createElement('calcite-dropdown-item', { key: 'signout', 'icon-start': 'sign-out' }, 'Sign Out')
    );
  }

  return React.createElement('calcite-dropdown', {
    open: args.open,
    placement: args.placement,
    'offset-distance': args.offsetDistance,
    'offset-skidding': args.offsetSkidding,
    disabled: args.disabled,
    scale: args.scale,
    'width-scale': args.widthScale,
  }, ...children);
};

const meta = {
  title: 'Calcite/Dropdown',
  component: CalciteDropdownComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: 'boolean',
      description: 'When true, the dropdown is open',
    },
    placement: {
      control: 'select',
      options: ['auto', 'auto-start', 'auto-end', 'top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'right', 'right-start', 'right-end', 'left', 'left-start', 'left-end'],
      description: 'Determines where the dropdown will be positioned relative to the trigger',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the dropdown',
    },
    widthScale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the width of the dropdown',
    },
    triggerText: {
      control: 'text',
      description: 'Text for the trigger button',
    },
    showGroups: {
      control: 'boolean',
      description: 'When true, shows grouped dropdown items',
    },
    offsetDistance: {
      control: 'number',
      description: 'Offset distance in pixels',
    },
    offsetSkidding: {
      control: 'number',
      description: 'Offset skidding in pixels',
    },
  },
  args: {
    open: false,
    placement: 'bottom-start',
    disabled: false,
    scale: 'm',
    widthScale: 'm',
    triggerText: 'Dropdown Menu',
    showGroups: false,
    offsetDistance: 6,
    offsetSkidding: 0,
  },
} satisfies Meta<typeof CalciteDropdownComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGroups: Story = {
  args: {
    showGroups: true,
    triggerText: 'Grouped Menu',
  },
};

export const Placements: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', padding: '40px' } },
      React.createElement('calcite-dropdown', { placement: 'top' },
        React.createElement('calcite-button', { slot: 'trigger', appearance: 'outline' }, 'Top'),
        React.createElement('calcite-dropdown-item', null, 'Item 1'),
        React.createElement('calcite-dropdown-item', null, 'Item 2')
      ),
      React.createElement('calcite-dropdown', { placement: 'bottom' },
        React.createElement('calcite-button', { slot: 'trigger', appearance: 'outline' }, 'Bottom'),
        React.createElement('calcite-dropdown-item', null, 'Item 1'),
        React.createElement('calcite-dropdown-item', null, 'Item 2')
      ),
      React.createElement('calcite-dropdown', { placement: 'right' },
        React.createElement('calcite-button', { slot: 'trigger', appearance: 'outline' }, 'Right'),
        React.createElement('calcite-dropdown-item', null, 'Item 1'),
        React.createElement('calcite-dropdown-item', null, 'Item 2')
      ),
      React.createElement('calcite-dropdown', { placement: 'left' },
        React.createElement('calcite-button', { slot: 'trigger', appearance: 'outline' }, 'Left'),
        React.createElement('calcite-dropdown-item', null, 'Item 1'),
        React.createElement('calcite-dropdown-item', null, 'Item 2')
      )
    )
  ),
};

export const Scales: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', gap: '16px' } },
      React.createElement('calcite-dropdown', { scale: 's' },
        React.createElement('calcite-button', { slot: 'trigger', scale: 's', appearance: 'outline' }, 'Small'),
        React.createElement('calcite-dropdown-item', null, 'Small Item'),
        React.createElement('calcite-dropdown-item', null, 'Another Item')
      ),
      React.createElement('calcite-dropdown', { scale: 'm' },
        React.createElement('calcite-button', { slot: 'trigger', scale: 'm', appearance: 'outline' }, 'Medium'),
        React.createElement('calcite-dropdown-item', null, 'Medium Item'),
        React.createElement('calcite-dropdown-item', null, 'Another Item')
      ),
      React.createElement('calcite-dropdown', { scale: 'l' },
        React.createElement('calcite-button', { slot: 'trigger', scale: 'l', appearance: 'outline' }, 'Large'),
        React.createElement('calcite-dropdown-item', null, 'Large Item'),
        React.createElement('calcite-dropdown-item', null, 'Another Item')
      )
    )
  ),
};

export const WithSelectionMode: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', gap: '16px' } },
      React.createElement('calcite-dropdown', null,
        React.createElement('calcite-button', { slot: 'trigger', appearance: 'outline' }, 'Single Selection'),
        React.createElement('calcite-dropdown-group', { 'selection-mode': 'single' },
          React.createElement('calcite-dropdown-item', { selected: true }, 'Option 1'),
          React.createElement('calcite-dropdown-item', null, 'Option 2'),
          React.createElement('calcite-dropdown-item', null, 'Option 3')
        )
      ),
      React.createElement('calcite-dropdown', null,
        React.createElement('calcite-button', { slot: 'trigger', appearance: 'outline' }, 'Multiple Selection'),
        React.createElement('calcite-dropdown-group', { 'selection-mode': 'multiple' },
          React.createElement('calcite-dropdown-item', { selected: true }, 'Option 1'),
          React.createElement('calcite-dropdown-item', { selected: true }, 'Option 2'),
          React.createElement('calcite-dropdown-item', null, 'Option 3')
        )
      )
    )
  ),
};