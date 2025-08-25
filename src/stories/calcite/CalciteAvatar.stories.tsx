// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteAvatarComponent = ({ ...args }: any) => {
  return React.createElement('calcite-avatar', {
    'full-name': args.fullName,
    username: args.username,
    'user-id': args.userId,
    thumbnail: args.thumbnail,
    scale: args.scale,
  });
};

const meta = {
  title: 'Calcite/Avatar',
  component: CalciteAvatarComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    fullName: {
      control: 'text',
      description: 'Full name of the user',
    },
    username: {
      control: 'text',
      description: 'Username (used for initials if no full name)',
    },
    userId: {
      control: 'text',
      description: 'User ID for generating consistent colors',
    },
    thumbnail: {
      control: 'text',
      description: 'URL to user thumbnail image',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the avatar',
    },
  },
  args: {
    fullName: 'Jane Smith',
    username: 'jsmith',
    userId: 'user123',
    thumbnail: '',
    scale: 'm',
  },
} satisfies Meta<typeof CalciteAvatarComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithThumbnail: Story = {
  args: {
    fullName: 'John Doe',
    thumbnail: 'https://via.placeholder.com/100x100/4CAF50/FFFFFF?text=JD',
  },
};

export const Initials: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <calcite-avatar full-name="Alice Johnson" />
      <calcite-avatar full-name="Bob Wilson" />
      <calcite-avatar full-name="Carol Davis" />
      <calcite-avatar username="dmiller" />
      <calcite-avatar username="egarcia" />
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <calcite-avatar full-name="Small User" scale="s" />
        <div style={{ fontSize: '12px', marginTop: '4px' }}>Small</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <calcite-avatar full-name="Medium User" scale="m" />
        <div style={{ fontSize: '12px', marginTop: '4px' }}>Medium</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <calcite-avatar full-name="Large User" scale="l" />
        <div style={{ fontSize: '12px', marginTop: '4px' }}>Large</div>
      </div>
    </div>
  ),
};

export const UserList: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <h4>Team Members</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px' }}>
          <calcite-avatar 
            full-name="Sarah Chen" 
            thumbnail="https://via.placeholder.com/40x40/2196F3/FFFFFF?text=SC" 
          />
          <div>
            <div style={{ fontWeight: 'bold' }}>Sarah Chen</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Project Manager</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px' }}>
          <calcite-avatar full-name="Mike Rodriguez" />
          <div>
            <div style={{ fontWeight: 'bold' }}>Mike Rodriguez</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Developer</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px' }}>
          <calcite-avatar 
            full-name="Emily Watson" 
            thumbnail="https://via.placeholder.com/40x40/FF9800/FFFFFF?text=EW" 
          />
          <div>
            <div style={{ fontWeight: 'bold' }}>Emily Watson</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Designer</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px' }}>
          <calcite-avatar username="tlee" />
          <div>
            <div style={{ fontWeight: 'bold' }}>T. Lee</div>
            <div style={{ fontSize: '14px', color: '#666' }}>QA Engineer</div>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const AvatarGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h4>Project Team</h4>
        <div style={{ display: 'flex', marginLeft: '8px' }}>
          <calcite-avatar 
            full-name="Alex Kim" 
            thumbnail="https://via.placeholder.com/40x40/E91E63/FFFFFF?text=AK"
            style={{ marginLeft: '-8px' }}
          />
          <calcite-avatar 
            full-name="Jordan Smith" 
            thumbnail="https://via.placeholder.com/40x40/9C27B0/FFFFFF?text=JS"
            style={{ marginLeft: '-8px' }}
          />
          <calcite-avatar 
            full-name="Taylor Brown" 
            style={{ marginLeft: '-8px' }}
          />
          <calcite-avatar 
            username="rjohnson" 
            style={{ marginLeft: '-8px' }}
          />
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            backgroundColor: '#f0f0f0',
            border: '2px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            color: '#666',
            marginLeft: '-8px'
          }}>
            +3
          </div>
        </div>
      </div>
      
      <div>
        <h4>Recent Collaborators</h4>
        <div style={{ display: 'flex', gap: '8px' }}>
          <calcite-avatar full-name="Casey Johnson" scale="s" />
          <calcite-avatar username="mwilson" scale="s" />
          <calcite-avatar full-name="Dana Park" scale="s" />
          <calcite-avatar username="rthomas" scale="s" />
          <calcite-avatar full-name="Quinn Adams" scale="s" />
        </div>
      </div>
    </div>
  ),
};

export const ConsistentColors: Story = {
  render: () => (
    <div>
      <h4>Same User, Consistent Colors</h4>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
        Avatars generate consistent colors based on the user ID, ensuring the same user 
        always has the same background color across different instances.
      </p>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <calcite-avatar full-name="Sam Wilson" user-id="user123" />
        <calcite-avatar username="swilson" user-id="user123" />
        <calcite-avatar full-name="Samuel Wilson" user-id="user123" />
      </div>
      
      <div style={{ marginTop: '24px' }}>
        <h4>Different Users, Different Colors</h4>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <calcite-avatar full-name="User One" user-id="user001" />
          <calcite-avatar full-name="User Two" user-id="user002" />
          <calcite-avatar full-name="User Three" user-id="user003" />
          <calcite-avatar full-name="User Four" user-id="user004" />
          <calcite-avatar full-name="User Five" user-id="user005" />
        </div>
      </div>
    </div>
  ),
};