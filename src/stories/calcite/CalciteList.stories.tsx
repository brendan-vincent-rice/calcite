// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteListComponent = ({ ...args }) => {
  return (
    <calcite-list
      disabled={args.disabled}
      filter-enabled={args.filterEnabled}
      filter-placeholder={args.filterPlaceholder}
      filter-text={args.filterText}
      loading={args.loading}
      selection-appearance={args.selectionAppearance}
      selection-mode={args.selectionMode}
    >
      <calcite-list-item 
        label={args.item1Label}
        description={args.item1Description}
        value="item1"
        selected={args.item1Selected}
        disabled={args.item1Disabled}
      />
      <calcite-list-item 
        label={args.item2Label}
        description={args.item2Description}
        value="item2"
        selected={args.item2Selected}
        disabled={args.item2Disabled}
      />
      <calcite-list-item 
        label={args.item3Label}
        description={args.item3Description}
        value="item3"
        selected={args.item3Selected}
        disabled={args.item3Disabled}
      />
      <calcite-list-item 
        label={args.item4Label}
        description={args.item4Description}
        value="item4"
        selected={args.item4Selected}
        disabled={args.item4Disabled}
      />
    </calcite-list>
  );
};

const meta = {
  title: 'Calcite/List',
  component: CalciteListComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    filterEnabled: {
      control: 'boolean',
      description: 'When true, enables filtering functionality',
    },
    filterPlaceholder: {
      control: 'text',
      description: 'Placeholder text for the filter input',
    },
    filterText: {
      control: 'text',
      description: 'Text to filter the list items',
    },
    loading: {
      control: 'boolean',
      description: 'When true, content is waiting to be loaded',
    },
    selectionAppearance: {
      control: 'select',
      options: ['icon', 'border'],
      description: 'Appearance of selection indication',
    },
    selectionMode: {
      control: 'select',
      options: ['none', 'single', 'single-persist', 'multiple'],
      description: 'Selection mode for list items',
    },
    item1Label: {
      control: 'text',
      description: 'Label for first item',
    },
    item1Description: {
      control: 'text',
      description: 'Description for first item',
    },
    item1Selected: {
      control: 'boolean',
      description: 'Selected state for first item',
    },
    item1Disabled: {
      control: 'boolean',
      description: 'Disabled state for first item',
    },
    item2Label: {
      control: 'text',
      description: 'Label for second item',
    },
    item2Description: {
      control: 'text',
      description: 'Description for second item',
    },
    item2Selected: {
      control: 'boolean',
      description: 'Selected state for second item',
    },
    item2Disabled: {
      control: 'boolean',
      description: 'Disabled state for second item',
    },
    item3Label: {
      control: 'text',
      description: 'Label for third item',
    },
    item3Description: {
      control: 'text',
      description: 'Description for third item',
    },
    item3Selected: {
      control: 'boolean',
      description: 'Selected state for third item',
    },
    item3Disabled: {
      control: 'boolean',
      description: 'Disabled state for third item',
    },
    item4Label: {
      control: 'text',
      description: 'Label for fourth item',
    },
    item4Description: {
      control: 'text',
      description: 'Description for fourth item',
    },
    item4Selected: {
      control: 'boolean',
      description: 'Selected state for fourth item',
    },
    item4Disabled: {
      control: 'boolean',
      description: 'Disabled state for fourth item',
    },
  },
  args: {
    disabled: false,
    filterEnabled: false,
    filterPlaceholder: 'Filter items...',
    filterText: '',
    loading: false,
    selectionAppearance: 'icon',
    selectionMode: 'single',
    item1Label: 'First Item',
    item1Description: 'Description for the first item',
    item1Selected: true,
    item1Disabled: false,
    item2Label: 'Second Item',
    item2Description: 'Description for the second item',
    item2Selected: false,
    item2Disabled: false,
    item3Label: 'Third Item',
    item3Description: 'Description for the third item',
    item3Selected: false,
    item3Disabled: false,
    item4Label: 'Fourth Item',
    item4Description: 'Description for the fourth item',
    item4Selected: false,
    item4Disabled: true,
  },
} satisfies Meta<typeof CalciteListComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithFilter: Story = {
  args: {
    filterEnabled: true,
    filterPlaceholder: 'Search items...',
  },
};

export const SelectionModes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '32px' }}>
      <div style={{ width: '250px' }}>
        <h4>Single Selection</h4>
        <calcite-list selection-mode="single">
          <calcite-list-item label="Option A" value="a" selected />
          <calcite-list-item label="Option B" value="b" />
          <calcite-list-item label="Option C" value="c" />
        </calcite-list>
      </div>
      
      <div style={{ width: '250px' }}>
        <h4>Multiple Selection</h4>
        <calcite-list selection-mode="multiple">
          <calcite-list-item label="Feature A" value="fa" selected />
          <calcite-list-item label="Feature B" value="fb" selected />
          <calcite-list-item label="Feature C" value="fc" />
        </calcite-list>
      </div>
    </div>
  ),
};

export const SelectionAppearances: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '32px' }}>
      <div style={{ width: '250px' }}>
        <h4>Icon Appearance</h4>
        <calcite-list selection-mode="single" selection-appearance="icon">
          <calcite-list-item label="Item with icon selection" value="icon1" selected />
          <calcite-list-item label="Another item" value="icon2" />
        </calcite-list>
      </div>
      
      <div style={{ width: '250px' }}>
        <h4>Border Appearance</h4>
        <calcite-list selection-mode="single" selection-appearance="border">
          <calcite-list-item label="Item with border selection" value="border1" selected />
          <calcite-list-item label="Another item" value="border2" />
        </calcite-list>
      </div>
    </div>
  ),
};

export const TaskList: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <h4>Project Tasks</h4>
      <calcite-list filter-enabled selection-mode="multiple">
        <calcite-list-item 
          label="Design homepage mockup"
          description="Create wireframes and visual design"
          value="task1"
          selected
        >
          <calcite-action slot="actions-end" icon="pencil" label="Edit task" />
          <calcite-action slot="actions-end" icon="trash" label="Delete task" />
        </calcite-list-item>
        
        <calcite-list-item 
          label="Implement user authentication"
          description="Set up login and registration system"
          value="task2"
        >
          <calcite-action slot="actions-end" icon="pencil" label="Edit task" />
          <calcite-action slot="actions-end" icon="trash" label="Delete task" />
        </calcite-list-item>
        
        <calcite-list-item 
          label="Write API documentation"
          description="Document all API endpoints and responses"
          value="task3"
          selected
        >
          <calcite-action slot="actions-end" icon="pencil" label="Edit task" />
          <calcite-action slot="actions-end" icon="trash" label="Delete task" />
        </calcite-list-item>
        
        <calcite-list-item 
          label="Setup CI/CD pipeline"
          description="Configure automated testing and deployment"
          value="task4"
          disabled
        >
          <calcite-action slot="actions-end" icon="pencil" label="Edit task" />
          <calcite-action slot="actions-end" icon="trash" label="Delete task" />
        </calcite-list-item>
      </calcite-list>
    </div>
  ),
};

export const ContactList: Story = {
  render: () => (
    <div style={{ width: '350px' }}>
      <h4>Team Directory</h4>
      <calcite-list filter-enabled filter-placeholder="Search contacts...">
        <calcite-list-item label="Alice Johnson" description="Frontend Developer" value="alice">
          <calcite-avatar slot="content-start" full-name="Alice Johnson" scale="s" />
          <calcite-action slot="actions-end" icon="phone" label="Call Alice" />
          <calcite-action slot="actions-end" icon="mail" label="Email Alice" />
        </calcite-list-item>
        
        <calcite-list-item label="Bob Smith" description="Backend Developer" value="bob">
          <calcite-avatar slot="content-start" full-name="Bob Smith" scale="s" />
          <calcite-action slot="actions-end" icon="phone" label="Call Bob" />
          <calcite-action slot="actions-end" icon="mail" label="Email Bob" />
        </calcite-list-item>
        
        <calcite-list-item label="Carol Davis" description="UX Designer" value="carol">
          <calcite-avatar slot="content-start" full-name="Carol Davis" scale="s" />
          <calcite-action slot="actions-end" icon="phone" label="Call Carol" />
          <calcite-action slot="actions-end" icon="mail" label="Email Carol" />
        </calcite-list-item>
        
        <calcite-list-item label="David Wilson" description="Project Manager" value="david">
          <calcite-avatar slot="content-start" full-name="David Wilson" scale="s" />
          <calcite-action slot="actions-end" icon="phone" label="Call David" />
          <calcite-action slot="actions-end" icon="mail" label="Email David" />
        </calcite-list-item>
      </calcite-list>
    </div>
  ),
};

export const FilesList: Story = {
  render: () => (
    <div style={{ width: '450px' }}>
      <h4>Project Files</h4>
      <calcite-list filter-enabled>
        <calcite-list-item 
          label="homepage.html"
          description="Main landing page • Modified 2 hours ago"
          value="homepage"
        >
          <calcite-icon slot="content-start" icon="document" scale="s" />
          <calcite-action slot="actions-end" icon="download" label="Download" />
          <calcite-action slot="actions-end" icon="duplicate" label="Copy" />
          <calcite-action slot="actions-end" icon="trash" label="Delete" />
        </calcite-list-item>
        
        <calcite-list-item 
          label="styles.css"
          description="Main stylesheet • Modified 1 day ago"
          value="styles"
        >
          <calcite-icon slot="content-start" icon="file-text" scale="s" />
          <calcite-action slot="actions-end" icon="download" label="Download" />
          <calcite-action slot="actions-end" icon="duplicate" label="Copy" />
          <calcite-action slot="actions-end" icon="trash" label="Delete" />
        </calcite-list-item>
        
        <calcite-list-item 
          label="app.js"
          description="Main application script • Modified 3 hours ago"
          value="app"
        >
          <calcite-icon slot="content-start" icon="code" scale="s" />
          <calcite-action slot="actions-end" icon="download" label="Download" />
          <calcite-action slot="actions-end" icon="duplicate" label="Copy" />
          <calcite-action slot="actions-end" icon="trash" label="Delete" />
        </calcite-list-item>
        
        <calcite-list-item 
          label="logo.png"
          description="Company logo • 1.2 MB • Modified 1 week ago"
          value="logo"
        >
          <calcite-icon slot="content-start" icon="image" scale="s" />
          <calcite-action slot="actions-end" icon="download" label="Download" />
          <calcite-action slot="actions-end" icon="duplicate" label="Copy" />
          <calcite-action slot="actions-end" icon="trash" label="Delete" />
        </calcite-list-item>
      </calcite-list>
    </div>
  ),
};

export const Loading: Story = {
  args: {
    loading: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};