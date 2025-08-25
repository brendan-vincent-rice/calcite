import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteChipComponent = ({ ...args }: any) => {
  return React.createElement('calcite-chip', {
    appearance: args.appearance,
    closable: args.closable,
    disabled: args.disabled,
    icon: args.icon,
    kind: args.kind,
    scale: args.scale,
    selected: args.selected,
    value: args.value,
  }, args.children);
};

const meta = {
  title: 'Calcite/Chip',
  component: CalciteChipComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['solid', 'clear'],
      description: 'Specifies the appearance of the chip',
    },
    closable: {
      control: 'boolean',
      description: 'When true, shows a close button',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    icon: {
      control: 'text',
      description: 'Specifies an icon to display',
    },
    kind: {
      control: 'select',
      options: ['brand', 'inverse', 'neutral'],
      description: 'Specifies the kind of chip',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the chip',
    },
    selected: {
      control: 'boolean',
      description: 'When true, the chip appears selected',
    },
    value: {
      control: 'text',
      description: 'Value associated with the chip',
    },
    children: {
      control: 'text',
      description: 'Chip text content',
    },
  },
  args: {
    appearance: 'solid',
    closable: false,
    disabled: false,
    icon: '',
    kind: 'neutral',
    scale: 'm',
    selected: false,
    value: 'chip-value',
    children: 'Sample Chip',
  },
} satisfies Meta<typeof CalciteChipComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Appearances: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  }, [
    React.createElement('calcite-chip', { key: 'solid', appearance: 'solid' }, 'Solid Chip'),
    React.createElement('calcite-chip', { key: 'clear', appearance: 'clear' }, 'Clear Chip')
  ]),
};

export const Kinds: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  }, [
    React.createElement('calcite-chip', { key: 'brand', kind: 'brand' }, 'Brand'),
    React.createElement('calcite-chip', { key: 'neutral', kind: 'neutral' }, 'Neutral'),
    React.createElement('calcite-chip', { key: 'inverse', kind: 'inverse' }, 'Inverse')
  ]),
};

export const WithIcons: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  }, [
    React.createElement('calcite-chip', { key: 'tag', icon: 'tag' }, 'Tag'),
    React.createElement('calcite-chip', { key: 'star', icon: 'star' }, 'Favorite'),
    React.createElement('calcite-chip', { key: 'user', icon: 'user' }, 'Person'),
    React.createElement('calcite-chip', { key: 'calendar', icon: 'calendar' }, 'Event'),
    React.createElement('calcite-chip', { key: 'layer', icon: 'layer' }, 'Layer')
  ]),
};

export const Closable: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  }, [
    React.createElement('calcite-chip', { key: 'removable', closable: true }, 'Removable Tag'),
    React.createElement('calcite-chip', { key: 'john', closable: true, icon: 'user' }, 'John Smith'),
    React.createElement('calcite-chip', { key: 'category', closable: true, icon: 'tag' }, 'Category'),
    React.createElement('calcite-chip', { key: 'selected', closable: true, selected: true }, 'Selected & Removable')
  ]),
};

export const States: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
  }, [
    React.createElement('calcite-chip', { key: 'default' }, 'Default'),
    React.createElement('calcite-chip', { key: 'selected', selected: true }, 'Selected'),
    React.createElement('calcite-chip', { key: 'disabled', disabled: true }, 'Disabled'),
    React.createElement('calcite-chip', { key: 'both', disabled: true, selected: true }, 'Disabled + Selected')
  ]),
};

export const Scales: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', gap: '8px', alignItems: 'center' }
  }, [
    React.createElement('calcite-chip', { key: 's', scale: 's' }, 'Small'),
    React.createElement('calcite-chip', { key: 'm', scale: 'm' }, 'Medium'),
    React.createElement('calcite-chip', { key: 'l', scale: 'l' }, 'Large')
  ]),
};

export const TagsExample: Story = {
  render: () => React.createElement('div', {
    style: { width: '400px' }
  }, [
    React.createElement('h4', { key: 'article-title' }, 'Article Tags'),
    React.createElement('div', {
      key: 'article-tags',
      style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }
    }, [
      React.createElement('calcite-chip', { key: 'js', icon: 'tag', closable: true }, 'JavaScript'),
      React.createElement('calcite-chip', { key: 'react', icon: 'tag', closable: true }, 'React'),
      React.createElement('calcite-chip', { key: 'web', icon: 'tag', closable: true }, 'Web Development'),
      React.createElement('calcite-chip', { key: 'frontend', icon: 'tag', closable: true }, 'Frontend'),
      React.createElement('calcite-chip', { key: 'ts', icon: 'tag', closable: true }, 'TypeScript')
    ]),
    React.createElement('h4', { key: 'filter-title' }, 'Filter Categories'),
    React.createElement('div', {
      key: 'filter-categories',
      style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
    }, [
      React.createElement('calcite-chip', { key: 'all', selected: true }, 'All'),
      React.createElement('calcite-chip', { key: 'news' }, 'News'),
      React.createElement('calcite-chip', { key: 'tutorials' }, 'Tutorials'),
      React.createElement('calcite-chip', { key: 'reviews' }, 'Reviews'),
      React.createElement('calcite-chip', { key: 'updates' }, 'Updates')
    ])
  ]),
};

export const TeamMembers: Story = {
  render: () => React.createElement('div', {
    style: { width: '400px' }
  }, [
    React.createElement('h4', { key: 'title' }, 'Project Team'),
    React.createElement('div', {
      key: 'team',
      style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
    }, [
      React.createElement('calcite-chip', { key: 'alice', icon: 'user', closable: true, kind: 'brand' }, 'Alice Johnson'),
      React.createElement('calcite-chip', { key: 'bob', icon: 'user', closable: true, kind: 'brand' }, 'Bob Smith'),
      React.createElement('calcite-chip', { key: 'carol', icon: 'user', closable: true, kind: 'brand' }, 'Carol Davis'),
      React.createElement('calcite-chip', { key: 'david', icon: 'user', closable: true, kind: 'brand' }, 'David Wilson'),
      React.createElement('calcite-chip', { key: 'add', icon: 'plus', appearance: 'clear' }, 'Add member')
    ])
  ]),
};

export const StatusChips: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '16px' }
  }, [
    React.createElement('div', { key: 'task-status' }, [
      React.createElement('h4', { key: 'title' }, 'Task Status'),
      React.createElement('div', {
        key: 'chips',
        style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
      }, [
        React.createElement('calcite-chip', { key: 'draft', kind: 'neutral' }, 'Draft'),
        React.createElement('calcite-chip', { key: 'progress', kind: 'brand' }, 'In Progress'),
        React.createElement('calcite-chip', { key: 'review', kind: 'neutral', icon: 'clock' }, 'Pending Review'),
        React.createElement('calcite-chip', { key: 'completed', kind: 'brand', icon: 'check' }, 'Completed')
      ])
    ]),
    React.createElement('div', { key: 'priority' }, [
      React.createElement('h4', { key: 'title' }, 'Priority Levels'),
      React.createElement('div', {
        key: 'chips',
        style: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
      }, [
        React.createElement('calcite-chip', { key: 'low', scale: 's', appearance: 'clear' }, 'Low'),
        React.createElement('calcite-chip', { key: 'medium', scale: 's' }, 'Medium'),
        React.createElement('calcite-chip', { key: 'high', scale: 's', kind: 'brand' }, 'High'),
        React.createElement('calcite-chip', { key: 'critical', scale: 's', kind: 'inverse' }, 'Critical')
      ])
    ])
  ]),
};

export const InteractiveFilters: Story = {
  render: () => React.createElement('div', {
    style: { width: '500px' }
  }, [
    React.createElement('h4', { key: 'title' }, 'Filter Options'),
    React.createElement('p', {
      key: 'description',
      style: { fontSize: '14px', color: '#666', marginBottom: '16px' }
    }, 'Click chips to select/deselect filter options'),
    React.createElement('div', {
      key: 'sections',
      style: { display: 'flex', flexDirection: 'column', gap: '16px' }
    }, [
      React.createElement('div', { key: 'content-type' }, [
        React.createElement('strong', { key: 'label' }, 'Content Type:'),
        React.createElement('div', {
          key: 'chips',
          style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }
        }, [
          React.createElement('calcite-chip', { key: 'all', selected: true }, 'All'),
          React.createElement('calcite-chip', { key: 'articles' }, 'Articles'),
          React.createElement('calcite-chip', { key: 'videos' }, 'Videos'),
          React.createElement('calcite-chip', { key: 'podcasts' }, 'Podcasts'),
          React.createElement('calcite-chip', { key: 'webinars' }, 'Webinars')
        ])
      ]),
      React.createElement('div', { key: 'topics' }, [
        React.createElement('strong', { key: 'label' }, 'Topics:'),
        React.createElement('div', {
          key: 'chips',
          style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }
        }, [
          React.createElement('calcite-chip', { key: 'gis', icon: 'map' }, 'GIS'),
          React.createElement('calcite-chip', { key: 'analysis', icon: 'analysis', selected: true }, 'Data Analysis'),
          React.createElement('calcite-chip', { key: 'web-dev', icon: 'web-map' }, 'Web Development'),
          React.createElement('calcite-chip', { key: 'mobile', icon: 'mobile' }, 'Mobile Apps'),
          React.createElement('calcite-chip', { key: 'cloud', icon: 'cloud' }, 'Cloud Computing')
        ])
      ]),
      React.createElement('div', { key: 'difficulty' }, [
        React.createElement('strong', { key: 'label' }, 'Difficulty:'),
        React.createElement('div', {
          key: 'chips',
          style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }
        }, [
          React.createElement('calcite-chip', { key: 'beginner', scale: 's' }, 'Beginner'),
          React.createElement('calcite-chip', { key: 'intermediate', scale: 's', selected: true }, 'Intermediate'),
          React.createElement('calcite-chip', { key: 'advanced', scale: 's' }, 'Advanced')
        ])
      ])
    ])
  ]),
};