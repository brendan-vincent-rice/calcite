import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteAccordionComponent = ({ ...args }: any) => {
  return React.createElement('calcite-accordion', {
    appearance: args.appearance,
    'icon-position': args.iconPosition,
    'icon-type': args.iconType,
    scale: args.scale,
    'selection-mode': args.selectionMode,
  }, [
    React.createElement('calcite-accordion-item', {
      key: 'item1',
      expanded: args.firstItemExpanded,
      heading: args.firstItemHeading,
      description: args.firstItemDescription,
      'icon-start': args.firstItemIcon,
    }, React.createElement('div', { key: 'content1' }, args.firstItemContent)),
    
    React.createElement('calcite-accordion-item', {
      key: 'item2',
      expanded: args.secondItemExpanded,
      heading: args.secondItemHeading,
      description: args.secondItemDescription,
      'icon-start': args.secondItemIcon,
    }, React.createElement('div', { key: 'content2' }, args.secondItemContent)),
    
    React.createElement('calcite-accordion-item', {
      key: 'item3',
      expanded: args.thirdItemExpanded,
      heading: args.thirdItemHeading,
      description: args.thirdItemDescription,
      'icon-start': args.thirdItemIcon,
    }, React.createElement('div', { key: 'content3' }, args.thirdItemContent))
  ]);
};

const meta: Meta<typeof CalciteAccordionComponent> = {
  title: 'Calcite/Accordion',
  component: CalciteAccordionComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['default', 'transparent'],
      description: 'Specifies the appearance of the accordion',
    },
    iconPosition: {
      control: 'select',
      options: ['start', 'end'],
      description: 'Specifies the position of the expand/collapse icon',
    },
    iconType: {
      control: 'select',
      options: ['chevron', 'caret', 'plus-minus'],
      description: 'Specifies the type of expand/collapse icon',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the accordion',
    },
    selectionMode: {
      control: 'select',
      options: ['single', 'multiple', 'single-persist'],
      description: 'Specifies the selection mode',
    },
    firstItemHeading: {
      control: 'text',
      description: 'First item heading',
    },
    firstItemDescription: {
      control: 'text',
      description: 'First item description',
    },
    firstItemContent: {
      control: 'text',
      description: 'First item content',
    },
    firstItemIcon: {
      control: 'text',
      description: 'First item icon',
    },
    firstItemExpanded: {
      control: 'boolean',
      description: 'First item expanded state',
    },
    secondItemHeading: {
      control: 'text',
      description: 'Second item heading',
    },
    secondItemDescription: {
      control: 'text',
      description: 'Second item description',
    },
    secondItemContent: {
      control: 'text',
      description: 'Second item content',
    },
    secondItemIcon: {
      control: 'text',
      description: 'Second item icon',
    },
    secondItemExpanded: {
      control: 'boolean',
      description: 'Second item expanded state',
    },
    thirdItemHeading: {
      control: 'text',
      description: 'Third item heading',
    },
    thirdItemDescription: {
      control: 'text',
      description: 'Third item description',
    },
    thirdItemContent: {
      control: 'text',
      description: 'Third item content',
    },
    thirdItemIcon: {
      control: 'text',
      description: 'Third item icon',
    },
    thirdItemExpanded: {
      control: 'boolean',
      description: 'Third item expanded state',
    },
  },
  args: {
    appearance: 'default',
    iconPosition: 'end',
    iconType: 'chevron',
    scale: 'm',
    selectionMode: 'multiple',
    firstItemHeading: 'Getting Started',
    firstItemDescription: 'Learn the basics',
    firstItemContent: 'This section covers the fundamental concepts and basic setup procedures. Follow these steps to get up and running quickly with your new application.',
    firstItemIcon: 'play',
    firstItemExpanded: true,
    secondItemHeading: 'Advanced Features',
    secondItemDescription: 'Explore powerful capabilities',
    secondItemContent: 'Dive deeper into advanced functionality including custom configurations, integrations, and power-user features that can enhance your workflow.',
    secondItemIcon: 'gear',
    secondItemExpanded: false,
    thirdItemHeading: 'Troubleshooting',
    thirdItemDescription: 'Common issues and solutions',
    thirdItemContent: 'Find solutions to common problems and learn how to debug issues. This section includes step-by-step troubleshooting guides and FAQs.',
    thirdItemIcon: 'wrench',
    thirdItemExpanded: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SelectionModes: Story = {
  render: () => React.createElement('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '32px', width: '500px' }
  }, [
    React.createElement('div', { key: 'single' }, [
      React.createElement('h4', { key: 'title' }, 'Single Selection'),
      React.createElement('calcite-accordion', {
        key: 'accordion',
        'selection-mode': 'single'
      }, [
        React.createElement('calcite-accordion-item', {
          key: 'item1',
          heading: 'Item 1',
          expanded: true
        }, React.createElement('div', null, 'Only one item can be expanded at a time.')),
        React.createElement('calcite-accordion-item', {
          key: 'item2',
          heading: 'Item 2'
        }, React.createElement('div', null, 'Expanding this will collapse the other.')),
        React.createElement('calcite-accordion-item', {
          key: 'item3',
          heading: 'Item 3'
        }, React.createElement('div', null, 'Same behavior applies here.'))
      ])
    ]),
    
    React.createElement('div', { key: 'multiple' }, [
      React.createElement('h4', { key: 'title' }, 'Multiple Selection'),
      React.createElement('calcite-accordion', {
        key: 'accordion',
        'selection-mode': 'multiple'
      }, [
        React.createElement('calcite-accordion-item', {
          key: 'item1',
          heading: 'Item 1',
          expanded: true
        }, React.createElement('div', null, 'Multiple items can be expanded simultaneously.')),
        React.createElement('calcite-accordion-item', {
          key: 'item2',
          heading: 'Item 2',
          expanded: true
        }, React.createElement('div', null, 'This is also expanded at the same time.')),
        React.createElement('calcite-accordion-item', {
          key: 'item3',
          heading: 'Item 3'
        }, React.createElement('div', null, 'This one is collapsed but can be opened too.'))
      ])
    ])
  ])
};

export const FAQ: Story = {
  render: () => React.createElement('div', {
    style: { width: '600px' }
  }, [
    React.createElement('h3', {
      key: 'title',
      style: { marginBottom: '16px' }
    }, 'Frequently Asked Questions'),
    React.createElement('calcite-accordion', {
      key: 'accordion',
      'selection-mode': 'single'
    }, [
      React.createElement('calcite-accordion-item', {
        key: 'faq1',
        heading: 'What is Calcite Design System?',
        description: 'Learn about the design system'
      }, React.createElement('div', null, 'Calcite Design System is a collection of design and development resources for creating beautiful, consistent experiences across Esri\'s products.')),
      
      React.createElement('calcite-accordion-item', {
        key: 'faq2',
        heading: 'How do I install Calcite components?',
        description: 'Installation instructions'
      }, React.createElement('div', null, [
        React.createElement('p', { key: 'p1' }, 'You can install Calcite components using npm:'),
        React.createElement('code', {
          key: 'code',
          style: { backgroundColor: '#f5f5f5', padding: '4px 8px', borderRadius: '4px' }
        }, 'npm install @esri/calcite-components'),
        React.createElement('p', {
          key: 'p2',
          style: { marginTop: '8px' }
        }, 'Then import the CSS and components in your application.')
      ])),
      
      React.createElement('calcite-accordion-item', {
        key: 'faq3',
        heading: 'Are Calcite components accessible?',
        description: 'Accessibility information'
      }, React.createElement('div', null, 'Yes! Calcite components are built with accessibility in mind and follow WCAG guidelines. They include proper ARIA labels, keyboard navigation, and screen reader support.')),
      
      React.createElement('calcite-accordion-item', {
        key: 'faq4',
        heading: 'Can I customize the appearance?',
        description: 'Theming and customization'
      }, React.createElement('div', null, 'Calcite components support CSS custom properties for theming. You can customize colors, spacing, and other design tokens to match your brand while maintaining consistency with the design system.'))
    ])
  ])
};