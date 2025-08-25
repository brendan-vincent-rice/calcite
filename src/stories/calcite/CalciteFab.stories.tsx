// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteFabComponent = ({ ...args }: any) => {
  return React.createElement('div', {
    style: { position: 'relative', height: '300px', width: '300px', border: '1px dashed #ccc' }
  }, [
    React.createElement('calcite-fab', {
      key: 'fab',
      appearance: args.appearance,
      kind: args.kind,
      disabled: args.disabled,
      icon: args.icon,
      label: args.label,
      loading: args.loading,
      scale: args.scale,
      text: args.text,
      'text-enabled': args.textEnabled,
      style: {
        position: 'absolute',
        bottom: '16px',
        right: '16px'
      }
    }),
    React.createElement('div', {
      key: 'content',
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        color: '#666',
        fontSize: '14px'
      }
    }, 'Content area with FAB positioned at bottom-right')
  ]);
};

const meta = {
  title: 'Calcite/FAB (Floating Action Button)',
  component: CalciteFabComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['solid', 'outline', 'outline-fill', 'transparent'],
      description: 'Specifies the appearance of the FAB',
    },
    kind: {
      control: 'select',
      options: ['brand', 'danger', 'info', 'inverse', 'neutral', 'success', 'warning'],
      description: 'Specifies the kind of FAB',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    icon: {
      control: 'text',
      description: 'Icon to display in the FAB',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the FAB',
    },
    loading: {
      control: 'boolean',
      description: 'When true, content is waiting to be loaded',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the FAB',
    },
    text: {
      control: 'text',
      description: 'Text to display alongside the icon',
    },
    textEnabled: {
      control: 'boolean',
      description: 'When true, displays text alongside the icon',
    },
  },
  args: {
    appearance: 'solid',
    kind: 'brand',
    disabled: false,
    icon: 'plus',
    label: 'Add new item',
    loading: false,
    scale: 'm',
    text: 'Add',
    textEnabled: false,
  },
} satisfies Meta<typeof CalciteFabComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithText: Story = {
  args: {
    textEnabled: true,
    icon: 'plus',
    text: 'Add Item',
  },
};

export const Appearances: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
      <div style={{ position: 'relative', height: '200px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>Solid</div>
        <calcite-fab 
          appearance="solid" 
          icon="plus" 
          label="Solid FAB"
          style={{ position: 'absolute', bottom: '16px', right: '16px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '200px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>Outline</div>
        <calcite-fab 
          appearance="outline" 
          icon="plus" 
          label="Outline FAB"
          style={{ position: 'absolute', bottom: '16px', right: '16px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '200px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>Outline Fill</div>
        <calcite-fab 
          appearance="outline-fill" 
          icon="plus" 
          label="Outline Fill FAB"
          style={{ position: 'absolute', bottom: '16px', right: '16px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '200px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '16px', textAlign: 'center', color: '#666' }}>Transparent</div>
        <calcite-fab 
          appearance="transparent" 
          icon="plus" 
          label="Transparent FAB"
          style={{ position: 'absolute', bottom: '16px', right: '16px' }}
        />
      </div>
    </div>
  ),
};

export const Kinds: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
      <div style={{ position: 'relative', height: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Brand</div>
        <calcite-fab 
          kind="brand" 
          icon="star" 
          label="Brand FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Success</div>
        <calcite-fab 
          kind="success" 
          icon="check" 
          label="Success FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Danger</div>
        <calcite-fab 
          kind="danger" 
          icon="trash" 
          label="Danger FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Warning</div>
        <calcite-fab 
          kind="warning" 
          icon="exclamation-mark-triangle" 
          label="Warning FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Info</div>
        <calcite-fab 
          kind="info" 
          icon="information" 
          label="Info FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Neutral</div>
        <calcite-fab 
          kind="neutral" 
          icon="gear" 
          label="Neutral FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '32px' }}>
      <div style={{ position: 'relative', height: '150px', width: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Small</div>
        <calcite-fab 
          scale="s" 
          icon="plus" 
          label="Small FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', width: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Medium</div>
        <calcite-fab 
          scale="m" 
          icon="plus" 
          label="Medium FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
      
      <div style={{ position: 'relative', height: '150px', width: '150px', border: '1px dashed #ccc' }}>
        <div style={{ padding: '12px', textAlign: 'center', color: '#666', fontSize: '12px' }}>Large</div>
        <calcite-fab 
          scale="l" 
          icon="plus" 
          label="Large FAB"
          style={{ position: 'absolute', bottom: '12px', right: '12px' }}
        />
      </div>
    </div>
  ),
};

export const CommonUseCase: Story = {
  render: () => (
    <div style={{ position: 'relative', height: '400px', width: '600px', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
      <div style={{ 
        padding: '20px', 
        height: '100%', 
        backgroundColor: '#f8f9fa',
        boxSizing: 'border-box'
      }}>
        <h3 style={{ margin: '0 0 16px 0' }}>Project Dashboard</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div style={{ padding: '16px', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #e0e0e0' }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>Active Tasks</h4>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2196F3' }}>12</div>
          </div>
          <div style={{ padding: '16px', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #e0e0e0' }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>Completed</h4>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4CAF50' }}>8</div>
          </div>
        </div>
        <div style={{ padding: '16px', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #e0e0e0', height: '200px' }}>
          <h4 style={{ margin: '0 0 12px 0' }}>Recent Activity</h4>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#666' }}>
            <li>Task "Design homepage" completed</li>
            <li>New task "API integration" created</li>
            <li>Task "User testing" in progress</li>
          </ul>
        </div>
      </div>
      
      <calcite-fab 
        icon="plus" 
        label="Add new task"
        text="New Task"
        text-enabled
        style={{ position: 'absolute', bottom: '20px', right: '20px' }}
      />
    </div>
  ),
};

export const ChatApplication: Story = {
  render: () => (
    <div style={{ position: 'relative', height: '500px', width: '350px', border: '1px solid #ddd', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'white' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid #eee', backgroundColor: '#f8f9fa' }}>
        <h4 style={{ margin: 0 }}>Chat Room</h4>
      </div>
      
      <div style={{ padding: '16px', height: '380px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <calcite-avatar full-name="Alice" scale="s" />
            <strong style={{ fontSize: '14px' }}>Alice</strong>
            <span style={{ fontSize: '12px', color: '#666' }}>10:30 AM</span>
          </div>
          <div style={{ padding: '8px 12px', backgroundColor: '#e3f2fd', borderRadius: '12px', marginLeft: '32px' }}>
            Hey everyone! How's the project going?
          </div>
        </div>
        
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <calcite-avatar full-name="Bob" scale="s" />
            <strong style={{ fontSize: '14px' }}>Bob</strong>
            <span style={{ fontSize: '12px', color: '#666' }}>10:32 AM</span>
          </div>
          <div style={{ padding: '8px 12px', backgroundColor: '#f0f0f0', borderRadius: '12px', marginLeft: '32px' }}>
            Making good progress on the backend!
          </div>
        </div>
        
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <calcite-avatar full-name="Carol" scale="s" />
            <strong style={{ fontSize: '14px' }}>Carol</strong>
            <span style={{ fontSize: '12px', color: '#666' }}>10:35 AM</span>
          </div>
          <div style={{ padding: '8px 12px', backgroundColor: '#e8f5e8', borderRadius: '12px', marginLeft: '32px' }}>
            UI designs are ready for review 🎨
          </div>
        </div>
      </div>
      
      <calcite-fab 
        icon="message" 
        label="New message"
        scale="s"
        kind="brand"
        style={{ position: 'absolute', bottom: '16px', right: '16px' }}
      />
    </div>
  ),
};

export const Loading: Story = {
  args: {
    loading: true,
    icon: 'upload',
    label: 'Uploading...',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    icon: 'plus',
    label: 'Disabled FAB',
  },
};