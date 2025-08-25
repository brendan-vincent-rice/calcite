// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteTabsComponent = ({ ...args }) => {
  return (
    <calcite-tabs
      layout={args.layout}
      position={args.position}
      scale={args.scale}
      bordered={args.bordered}
    >
      <calcite-tab-nav slot="title-group">
        <calcite-tab-title selected={args.firstTabSelected}>
          {args.tab1Icon && <calcite-icon icon={args.tab1Icon} slot="icon" />}
          {args.tab1Title}
        </calcite-tab-title>
        <calcite-tab-title selected={args.secondTabSelected}>
          {args.tab2Icon && <calcite-icon icon={args.tab2Icon} slot="icon" />}
          {args.tab2Title}
        </calcite-tab-title>
        <calcite-tab-title selected={args.thirdTabSelected}>
          {args.tab3Icon && <calcite-icon icon={args.tab3Icon} slot="icon" />}
          {args.tab3Title}
        </calcite-tab-title>
      </calcite-tab-nav>
      
      <calcite-tab selected={args.firstTabSelected}>
        <div style={{ padding: '16px' }}>{args.tab1Content}</div>
      </calcite-tab>
      <calcite-tab selected={args.secondTabSelected}>
        <div style={{ padding: '16px' }}>{args.tab2Content}</div>
      </calcite-tab>
      <calcite-tab selected={args.thirdTabSelected}>
        <div style={{ padding: '16px' }}>{args.tab3Content}</div>
      </calcite-tab>
    </calcite-tabs>
  );
};

const meta = {
  title: 'Calcite/Tabs',
  component: CalciteTabsComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    layout: {
      control: 'select',
      options: ['inline', 'center'],
      description: 'Defines the layout of the tabs',
    },
    position: {
      control: 'select',
      options: ['top', 'bottom'],
      description: 'Defines the position of tab titles relative to tab content',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the tabs',
    },
    bordered: {
      control: 'boolean',
      description: 'When true, displays a border around the tabs',
    },
    tab1Title: {
      control: 'text',
      description: 'First tab title',
    },
    tab2Title: {
      control: 'text',
      description: 'Second tab title',
    },
    tab3Title: {
      control: 'text',
      description: 'Third tab title',
    },
    tab1Content: {
      control: 'text',
      description: 'First tab content',
    },
    tab2Content: {
      control: 'text',
      description: 'Second tab content',
    },
    tab3Content: {
      control: 'text',
      description: 'Third tab content',
    },
    tab1Icon: {
      control: 'text',
      description: 'First tab icon',
    },
    tab2Icon: {
      control: 'text',
      description: 'Second tab icon',
    },
    tab3Icon: {
      control: 'text',
      description: 'Third tab icon',
    },
  },
  args: {
    layout: 'inline',
    position: 'top',
    scale: 'm',
    bordered: false,
    firstTabSelected: true,
    secondTabSelected: false,
    thirdTabSelected: false,
    tab1Title: 'Tab 1',
    tab2Title: 'Tab 2',
    tab3Title: 'Tab 3',
    tab1Content: 'This is the content for Tab 1. It contains information relevant to the first tab.',
    tab2Content: 'This is the content for Tab 2. It shows different information than Tab 1.',
    tab3Content: 'This is the content for Tab 3. Each tab can contain unique content.',
  },
} satisfies Meta<typeof CalciteTabsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcons: Story = {
  args: {
    tab1Icon: 'home',
    tab2Icon: 'user',
    tab3Icon: 'settings',
    tab1Title: 'Home',
    tab2Title: 'Profile',
    tab3Title: 'Settings',
    tab1Content: 'Welcome to the home page. This is your dashboard with overview information.',
    tab2Content: 'Manage your profile information and account settings here.',
    tab3Content: 'Configure application settings and preferences.',
  },
};

export const Layouts: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h3>Inline Layout</h3>
        <calcite-tabs layout="inline">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Inline Tab 1</calcite-tab-title>
            <calcite-tab-title>Inline Tab 2</calcite-tab-title>
            <calcite-tab-title>Inline Tab 3</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '16px' }}>Content for inline tab 1</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Content for inline tab 2</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Content for inline tab 3</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
      
      <div>
        <h3>Center Layout</h3>
        <calcite-tabs layout="center">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Center Tab 1</calcite-tab-title>
            <calcite-tab-title>Center Tab 2</calcite-tab-title>
            <calcite-tab-title>Center Tab 3</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '16px' }}>Content for center tab 1</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Content for center tab 2</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Content for center tab 3</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
    </div>
  ),
};

export const Positions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h3>Top Position</h3>
        <calcite-tabs position="top">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Top Tab 1</calcite-tab-title>
            <calcite-tab-title>Top Tab 2</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '16px' }}>Content with tabs on top</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Second tab content</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
      
      <div>
        <h3>Bottom Position</h3>
        <calcite-tabs position="bottom">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Bottom Tab 1</calcite-tab-title>
            <calcite-tab-title>Bottom Tab 2</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '16px' }}>Content with tabs on bottom</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Second tab content</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h4>Small Scale</h4>
        <calcite-tabs scale="s">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Small</calcite-tab-title>
            <calcite-tab-title>Tab 2</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '12px' }}>Small tabs content</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '12px' }}>Tab 2 content</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
      
      <div>
        <h4>Medium Scale</h4>
        <calcite-tabs scale="m">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Medium</calcite-tab-title>
            <calcite-tab-title>Tab 2</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '16px' }}>Medium tabs content</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '16px' }}>Tab 2 content</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
      
      <div>
        <h4>Large Scale</h4>
        <calcite-tabs scale="l">
          <calcite-tab-nav slot="title-group">
            <calcite-tab-title selected>Large</calcite-tab-title>
            <calcite-tab-title>Tab 2</calcite-tab-title>
          </calcite-tab-nav>
          <calcite-tab selected>
            <div style={{ padding: '20px' }}>Large tabs content</div>
          </calcite-tab>
          <calcite-tab>
            <div style={{ padding: '20px' }}>Tab 2 content</div>
          </calcite-tab>
        </calcite-tabs>
      </div>
    </div>
  ),
};

export const Bordered: Story = {
  args: {
    bordered: true,
    tab1Content: 'This tab set has borders enabled for a more defined appearance.',
  },
};