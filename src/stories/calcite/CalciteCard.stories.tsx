import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteCardComponent = ({ ...args }: any) => {
  const children = [];
  if (args.thumbnail) {
    children.push(React.createElement('img', { key: 'thumbnail', slot: 'thumbnail', src: args.thumbnail, alt: 'Thumbnail' }));
  }
  if (args.title) {
    children.push(React.createElement('span', { key: 'title', slot: 'title' }, args.title));
  }
  if (args.subtitle) {
    children.push(React.createElement('span', { key: 'subtitle', slot: 'subtitle' }, args.subtitle));
  }
  if (args.description) {
    children.push(React.createElement('span', { key: 'description', slot: 'description' }, args.description));
  }
  if (args.footerStart) {
    children.push(React.createElement('span', { key: 'footer-start', slot: 'footer-start' }, args.footerStart));
  }
  if (args.footerEnd) {
    children.push(React.createElement('span', { key: 'footer-end', slot: 'footer-end' }, args.footerEnd));
  }
  
  return React.createElement('calcite-card', {
    loading: args.loading,
    disabled: args.disabled,
    selectable: args.selectable,
    selected: args.selected,
  }, ...children);
};

const meta = {
  title: 'Calcite/Card',
  component: CalciteCardComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    loading: {
      control: 'boolean',
      description: 'When true, content is waiting to be loaded',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    selectable: {
      control: 'boolean',
      description: 'When true, the card is selectable',
    },
    selected: {
      control: 'boolean',
      description: 'When true, the card is selected',
    },
    title: {
      control: 'text',
      description: 'Title content for the card',
    },
    subtitle: {
      control: 'text',
      description: 'Subtitle content for the card',
    },
    description: {
      control: 'text',
      description: 'Description content for the card',
    },
    footerStart: {
      control: 'text',
      description: 'Footer start content',
    },
    footerEnd: {
      control: 'text',
      description: 'Footer end content',
    },
    thumbnail: {
      control: 'text',
      description: 'Thumbnail image URL',
    },
  },
  args: {
    loading: false,
    disabled: false,
    selectable: false,
    selected: false,
    title: 'Card Title',
    subtitle: 'Card Subtitle',
    description: 'This is a description of the card content.',
  },
} satisfies Meta<typeof CalciteCardComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithThumbnail: Story = {
  args: {
    thumbnail: 'https://via.placeholder.com/150',
    title: 'Card with Thumbnail',
    subtitle: 'Image card example',
    description: 'This card includes a thumbnail image.',
  },
};

export const WithFooter: Story = {
  args: {
    title: 'Card with Footer',
    description: 'This card has footer content.',
    footerStart: 'Footer Start',
    footerEnd: 'Footer End',
  },
};

export const Selectable: Story = {
  render: () => (
    React.createElement('div', { style: { display: 'flex', gap: '16px' } },
      React.createElement('calcite-card', { selectable: true },
        React.createElement('span', { slot: 'title' }, 'Selectable Card'),
        React.createElement('span', { slot: 'description' }, 'This card can be selected.')
      ),
      React.createElement('calcite-card', { selectable: true, selected: true },
        React.createElement('span', { slot: 'title' }, 'Selected Card'),
        React.createElement('span', { slot: 'description' }, 'This card is currently selected.')
      )
    )
  ),
};

export const Loading: Story = {
  args: {
    loading: true,
    title: 'Loading Card',
    description: 'This card is in a loading state.',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    title: 'Disabled Card',
    description: 'This card is disabled.',
  },
};

export const FullExample: Story = {
  render: () => (
    React.createElement('div', { style: { width: '300px' } },
      React.createElement('calcite-card', { selectable: true },
        React.createElement('img', {
          slot: 'thumbnail',
          src: 'https://via.placeholder.com/300x200?text=Card+Image',
          alt: 'Card example',
          style: { width: '100%', height: '200px', objectFit: 'cover' }
        }),
        React.createElement('span', { slot: 'title' }, 'Complete Card Example'),
        React.createElement('span', { slot: 'subtitle' }, 'With all features'),
        React.createElement('span', { slot: 'description' }, 'This card demonstrates all available slots including thumbnail, title, subtitle, description, and footer content.'),
        React.createElement('span', { slot: 'footer-start' }, 'Created: 2024'),
        React.createElement('span', { slot: 'footer-end' }, '⭐ 4.8')
      )
    )
  ),
};