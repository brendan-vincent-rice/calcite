// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteModalComponent = ({ ...args }) => {
  return (
    <>
      <calcite-button id="modal-trigger">Open Modal</calcite-button>
      <calcite-modal
        open={args.open}
        scale={args.scale}
        width={args.width}
        fullscreen={args.fullscreen}
        docked={args.docked}
        escape-disabled={args.escapeDisabled}
        outside-close-disabled={args.outsideCloseDisabled}
        close-button-disabled={args.closeButtonDisabled}
      >
        <div slot="header">{args.header}</div>
        <div slot="content">
          {args.content}
        </div>
        {args.showFooter && (
          <calcite-button slot="primary" appearance="solid">
            Primary Action
          </calcite-button>
        )}
        {args.showFooter && (
          <calcite-button slot="secondary" appearance="outline">
            Secondary Action
          </calcite-button>
        )}
      </calcite-modal>
    </>
  );
};

const meta = {
  title: 'Calcite/Modal',
  component: CalciteModalComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: 'boolean',
      description: 'When true, the modal is displayed',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the modal',
    },
    width: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the width of the modal',
    },
    fullscreen: {
      control: 'boolean',
      description: 'When true, the modal displays in fullscreen mode',
    },
    docked: {
      control: 'boolean',
      description: 'When true, the modal is docked to the bottom of the screen',
    },
    escapeDisabled: {
      control: 'boolean',
      description: 'When true, prevents the modal from closing when the Escape key is pressed',
    },
    outsideCloseDisabled: {
      control: 'boolean',
      description: 'When true, prevents the modal from closing when clicked outside',
    },
    closeButtonDisabled: {
      control: 'boolean',
      description: 'When true, hides the close button',
    },
    header: {
      control: 'text',
      description: 'Modal header content',
    },
    content: {
      control: 'text',
      description: 'Modal content',
    },
    showFooter: {
      control: 'boolean',
      description: 'When true, shows footer with action buttons',
    },
  },
  args: {
    open: true,
    scale: 'm',
    width: 'm',
    fullscreen: false,
    docked: false,
    escapeDisabled: false,
    outsideCloseDisabled: false,
    closeButtonDisabled: false,
    header: 'Modal Header',
    content: 'This is the modal content. You can place any content here including forms, text, or other components.',
    showFooter: true,
  },
} satisfies Meta<typeof CalciteModalComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px' }}>
      <calcite-button onclick="document.getElementById('modal-s').open = true">Small Modal</calcite-button>
      <calcite-button onclick="document.getElementById('modal-m').open = true">Medium Modal</calcite-button>
      <calcite-button onclick="document.getElementById('modal-l').open = true">Large Modal</calcite-button>
      
      <calcite-modal id="modal-s" scale="s">
        <div slot="header">Small Modal</div>
        <div slot="content">This is a small modal.</div>
      </calcite-modal>
      
      <calcite-modal id="modal-m" scale="m">
        <div slot="header">Medium Modal</div>
        <div slot="content">This is a medium modal.</div>
      </calcite-modal>
      
      <calcite-modal id="modal-l" scale="l">
        <div slot="header">Large Modal</div>
        <div slot="content">This is a large modal.</div>
      </calcite-modal>
    </div>
  ),
};

export const Widths: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px' }}>
      <calcite-button onclick="document.getElementById('modal-width-s').open = true">Small Width</calcite-button>
      <calcite-button onclick="document.getElementById('modal-width-m').open = true">Medium Width</calcite-button>
      <calcite-button onclick="document.getElementById('modal-width-l').open = true">Large Width</calcite-button>
      
      <calcite-modal id="modal-width-s" width="s">
        <div slot="header">Small Width Modal</div>
        <div slot="content">This modal has a small width.</div>
      </calcite-modal>
      
      <calcite-modal id="modal-width-m" width="m">
        <div slot="header">Medium Width Modal</div>
        <div slot="content">This modal has a medium width.</div>
      </calcite-modal>
      
      <calcite-modal id="modal-width-l" width="l">
        <div slot="header">Large Width Modal</div>
        <div slot="content">This modal has a large width.</div>
      </calcite-modal>
    </div>
  ),
};

export const WithForm: Story = {
  render: () => (
    <>
      <calcite-button onclick="document.getElementById('form-modal').open = true">Open Form Modal</calcite-button>
      <calcite-modal id="form-modal">
        <div slot="header">User Information</div>
        <div slot="content" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <calcite-label>
            Name
            <calcite-input placeholder="Enter your name" />
          </calcite-label>
          <calcite-label>
            Email
            <calcite-input type="email" placeholder="Enter your email" />
          </calcite-label>
          <calcite-label>
            Message
            <calcite-text-area placeholder="Enter your message" />
          </calcite-label>
        </div>
        <calcite-button slot="primary" appearance="solid">
          Submit
        </calcite-button>
        <calcite-button slot="secondary" appearance="outline">
          Cancel
        </calcite-button>
      </calcite-modal>
    </>
  ),
};

export const Fullscreen: Story = {
  args: {
    fullscreen: true,
    header: 'Fullscreen Modal',
    content: 'This modal takes up the entire screen.',
  },
};

export const Docked: Story = {
  args: {
    docked: true,
    header: 'Docked Modal',
    content: 'This modal is docked to the bottom of the screen.',
  },
};

export const NoCloseButton: Story = {
  args: {
    closeButtonDisabled: true,
    header: 'Modal without Close Button',
    content: 'This modal has no close button. Use the footer buttons to close.',
    showFooter: true,
  },
};