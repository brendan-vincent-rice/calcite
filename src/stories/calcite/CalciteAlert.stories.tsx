// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteAlertComponent = ({ ...args }) => {
  return (
    <calcite-alert
      open={args.open}
      kind={args.kind}
      icon={args.icon}
      auto-close={args.autoClose}
      auto-close-duration={args.autoCloseDuration}
      placement={args.placement}
      scale={args.scale}
      label={args.label}
    >
      <div slot="title">{args.title}</div>
      <div slot="message">{args.message}</div>
      {args.link && <calcite-link slot="link" href="#">{args.link}</calcite-link>}
    </calcite-alert>
  );
};

const meta = {
  title: 'Calcite/Alert',
  component: CalciteAlertComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: 'boolean',
      description: 'When true, the alert is displayed',
    },
    kind: {
      control: 'select',
      options: ['brand', 'danger', 'info', 'success', 'warning'],
      description: 'Specifies the kind of alert',
    },
    icon: {
      control: 'text',
      description: 'Specifies an icon to display',
    },
    autoClose: {
      control: 'boolean',
      description: 'When true, the alert will automatically close after a duration',
    },
    autoCloseDuration: {
      control: 'select',
      options: ['fast', 'medium', 'slow'],
      description: 'Duration before the alert automatically closes',
    },
    placement: {
      control: 'select',
      options: ['top', 'bottom'],
      description: 'Placement of the alert',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the alert',
    },
    title: {
      control: 'text',
      description: 'Alert title',
    },
    message: {
      control: 'text',
      description: 'Alert message',
    },
    link: {
      control: 'text',
      description: 'Link text',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the alert',
    },
  },
  args: {
    open: true,
    kind: 'info',
    placement: 'top',
    scale: 'm',
    title: 'Alert Title',
    message: 'This is an alert message.',
    autoClose: false,
    autoCloseDuration: 'medium',
  },
} satisfies Meta<typeof CalciteAlertComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Kinds: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <calcite-alert open kind="brand">
        <div slot="title">Brand Alert</div>
        <div slot="message">This is a brand alert message.</div>
      </calcite-alert>
      <calcite-alert open kind="info">
        <div slot="title">Info Alert</div>
        <div slot="message">This is an info alert message.</div>
      </calcite-alert>
      <calcite-alert open kind="success">
        <div slot="title">Success Alert</div>
        <div slot="message">This is a success alert message.</div>
      </calcite-alert>
      <calcite-alert open kind="warning">
        <div slot="title">Warning Alert</div>
        <div slot="message">This is a warning alert message.</div>
      </calcite-alert>
      <calcite-alert open kind="danger">
        <div slot="title">Danger Alert</div>
        <div slot="message">This is a danger alert message.</div>
      </calcite-alert>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <calcite-alert open kind="info" icon="information">
        <div slot="title">Info with Icon</div>
        <div slot="message">Information alert with custom icon.</div>
      </calcite-alert>
      <calcite-alert open kind="success" icon="check-circle">
        <div slot="title">Success with Icon</div>
        <div slot="message">Success alert with check icon.</div>
      </calcite-alert>
      <calcite-alert open kind="warning" icon="exclamation-mark-triangle">
        <div slot="title">Warning with Icon</div>
        <div slot="message">Warning alert with triangle icon.</div>
      </calcite-alert>
    </div>
  ),
};

export const WithLink: Story = {
  args: {
    title: 'Alert with Link',
    message: 'This alert includes a link for additional actions.',
    link: 'Learn More',
  },
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <calcite-alert open scale="s">
        <div slot="title">Small Alert</div>
        <div slot="message">This is a small alert.</div>
      </calcite-alert>
      <calcite-alert open scale="m">
        <div slot="title">Medium Alert</div>
        <div slot="message">This is a medium alert.</div>
      </calcite-alert>
      <calcite-alert open scale="l">
        <div slot="title">Large Alert</div>
        <div slot="message">This is a large alert.</div>
      </calcite-alert>
    </div>
  ),
};

export const AutoClose: Story = {
  args: {
    title: 'Auto-closing Alert',
    message: 'This alert will automatically close after 3 seconds.',
    autoClose: true,
    autoCloseDuration: 'medium',
  },
};

export const MessageOnly: Story = {
  render: () => (
    <calcite-alert open kind="info">
      <div slot="message">This alert only has a message, no title.</div>
    </calcite-alert>
  ),
};