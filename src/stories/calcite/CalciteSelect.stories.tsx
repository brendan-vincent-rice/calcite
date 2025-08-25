// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteSelectComponent = ({ ...args }) => {
  return (
    <calcite-select
      disabled={args.disabled}
      label={args.label}
      scale={args.scale}
      status={args.status}
      validation-message={args.validationMessage}
      width={args.width}
    >
      {args.showGroups ? (
        <>
          <calcite-option-group label="Fruits">
            <calcite-option value="apple" selected={args.appleSelected}>Apple</calcite-option>
            <calcite-option value="banana" selected={args.bananaSelected}>Banana</calcite-option>
            <calcite-option value="orange" selected={args.orangeSelected}>Orange</calcite-option>
          </calcite-option-group>
          <calcite-option-group label="Vegetables">
            <calcite-option value="carrot" selected={args.carrotSelected}>Carrot</calcite-option>
            <calcite-option value="broccoli" selected={args.broccoliSelected}>Broccoli</calcite-option>
            <calcite-option value="spinach" selected={args.spinachSelected}>Spinach</calcite-option>
          </calcite-option-group>
        </>
      ) : (
        <>
          <calcite-option value="" disabled>Choose an option...</calcite-option>
          <calcite-option value="option1" selected={args.option1Selected}>Option 1</calcite-option>
          <calcite-option value="option2" selected={args.option2Selected}>Option 2</calcite-option>
          <calcite-option value="option3" selected={args.option3Selected}>Option 3</calcite-option>
          <calcite-option value="option4" selected={args.option4Selected}>Option 4</calcite-option>
        </>
      )}
    </calcite-select>
  );
};

const meta = {
  title: 'Calcite/Select',
  component: CalciteSelectComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    label: {
      control: 'text',
      description: 'Accessible label for the select',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the select',
    },
    status: {
      control: 'select',
      options: ['idle', 'valid', 'invalid'],
      description: 'Specifies the validation status',
    },
    validationMessage: {
      control: 'text',
      description: 'Validation message text',
    },
    width: {
      control: 'select',
      options: ['auto', 'half', 'full'],
      description: 'Specifies the width of the select',
    },
    showGroups: {
      control: 'boolean',
      description: 'Show option groups instead of simple options',
    },
    option1Selected: {
      control: 'boolean',
      description: 'Option 1 selected state',
    },
    option2Selected: {
      control: 'boolean',
      description: 'Option 2 selected state',
    },
    option3Selected: {
      control: 'boolean',
      description: 'Option 3 selected state',
    },
    option4Selected: {
      control: 'boolean',
      description: 'Option 4 selected state',
    },
    appleSelected: {
      control: 'boolean',
      description: 'Apple option selected state',
    },
    bananaSelected: {
      control: 'boolean',
      description: 'Banana option selected state',
    },
    orangeSelected: {
      control: 'boolean',
      description: 'Orange option selected state',
    },
    carrotSelected: {
      control: 'boolean',
      description: 'Carrot option selected state',
    },
    broccoliSelected: {
      control: 'boolean',
      description: 'Broccoli option selected state',
    },
    spinachSelected: {
      control: 'boolean',
      description: 'Spinach option selected state',
    },
  },
  args: {
    disabled: false,
    label: 'Select an option',
    scale: 'm',
    status: 'idle',
    validationMessage: '',
    width: 'auto',
    showGroups: false,
    option1Selected: false,
    option2Selected: true,
    option3Selected: false,
    option4Selected: false,
    appleSelected: false,
    bananaSelected: true,
    orangeSelected: false,
    carrotSelected: false,
    broccoliSelected: false,
    spinachSelected: false,
  },
} satisfies Meta<typeof CalciteSelectComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGroups: Story = {
  args: {
    showGroups: true,
    label: 'Choose a food item',
  },
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Small Scale</label>
        <calcite-select scale="s">
          <calcite-option value="">Choose...</calcite-option>
          <calcite-option value="small1">Small Option 1</calcite-option>
          <calcite-option value="small2">Small Option 2</calcite-option>
        </calcite-select>
      </div>
      
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Medium Scale</label>
        <calcite-select scale="m">
          <calcite-option value="">Choose...</calcite-option>
          <calcite-option value="med1">Medium Option 1</calcite-option>
          <calcite-option value="med2">Medium Option 2</calcite-option>
        </calcite-select>
      </div>
      
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Large Scale</label>
        <calcite-select scale="l">
          <calcite-option value="">Choose...</calcite-option>
          <calcite-option value="large1">Large Option 1</calcite-option>
          <calcite-option value="large2">Large Option 2</calcite-option>
        </calcite-select>
      </div>
    </div>
  ),
};

export const ValidationStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <calcite-select status="valid" validation-message="Great choice!">
        <calcite-option value="" disabled>Choose...</calcite-option>
        <calcite-option value="valid" selected>Valid Selection</calcite-option>
        <calcite-option value="other">Other Option</calcite-option>
      </calcite-select>
      
      <calcite-select status="invalid" validation-message="Please select a valid option">
        <calcite-option value="" selected>Please select...</calcite-option>
        <calcite-option value="option1">Option 1</calcite-option>
        <calcite-option value="option2">Option 2</calcite-option>
      </calcite-select>
    </div>
  ),
};

export const Widths: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '400px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Auto Width</label>
        <calcite-select width="auto">
          <calcite-option value="auto">Auto width option</calcite-option>
          <calcite-option value="short">Short</calcite-option>
        </calcite-select>
      </div>
      
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Half Width</label>
        <calcite-select width="half">
          <calcite-option value="half">Half width option</calcite-option>
          <calcite-option value="another">Another option</calcite-option>
        </calcite-select>
      </div>
      
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Full Width</label>
        <calcite-select width="full">
          <calcite-option value="full">Full width option</calcite-option>
          <calcite-option value="extends">This extends the full width</calcite-option>
        </calcite-select>
      </div>
    </div>
  ),
};

export const Countries: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <calcite-select label="Select Country">
        <calcite-option value="" disabled selected>Choose a country...</calcite-option>
        <calcite-option value="us">United States</calcite-option>
        <calcite-option value="ca">Canada</calcite-option>
        <calcite-option value="uk">United Kingdom</calcite-option>
        <calcite-option value="de">Germany</calcite-option>
        <calcite-option value="fr">France</calcite-option>
        <calcite-option value="jp">Japan</calcite-option>
        <calcite-option value="au">Australia</calcite-option>
        <calcite-option value="br">Brazil</calcite-option>
        <calcite-option value="in">India</calcite-option>
        <calcite-option value="cn">China</calcite-option>
      </calcite-select>
    </div>
  ),
};

export const GeographicRegions: Story = {
  render: () => (
    <div style={{ width: '350px' }}>
      <calcite-select label="Select Region">
        <calcite-option value="" disabled selected>Choose a region...</calcite-option>
        
        <calcite-option-group label="North America">
          <calcite-option value="us">United States</calcite-option>
          <calcite-option value="ca">Canada</calcite-option>
          <calcite-option value="mx">Mexico</calcite-option>
        </calcite-option-group>
        
        <calcite-option-group label="Europe">
          <calcite-option value="uk">United Kingdom</calcite-option>
          <calcite-option value="de">Germany</calcite-option>
          <calcite-option value="fr">France</calcite-option>
          <calcite-option value="it">Italy</calcite-option>
          <calcite-option value="es">Spain</calcite-option>
        </calcite-option-group>
        
        <calcite-option-group label="Asia Pacific">
          <calcite-option value="jp">Japan</calcite-option>
          <calcite-option value="cn">China</calcite-option>
          <calcite-option value="in">India</calcite-option>
          <calcite-option value="au">Australia</calcite-option>
          <calcite-option value="sg">Singapore</calcite-option>
        </calcite-option-group>
        
        <calcite-option-group label="Other">
          <calcite-option value="br">Brazil</calcite-option>
          <calcite-option value="za">South Africa</calcite-option>
          <calcite-option value="eg">Egypt</calcite-option>
        </calcite-option-group>
      </calcite-select>
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 20px 0' }}>User Profile</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <calcite-label>
          Title
          <calcite-select>
            <calcite-option value="" disabled selected>Select title...</calcite-option>
            <calcite-option value="mr">Mr.</calcite-option>
            <calcite-option value="ms">Ms.</calcite-option>
            <calcite-option value="mrs">Mrs.</calcite-option>
            <calcite-option value="dr">Dr.</calcite-option>
            <calcite-option value="prof">Prof.</calcite-option>
          </calcite-select>
        </calcite-label>
        
        <calcite-label>
          Department
          <calcite-select>
            <calcite-option value="" disabled selected>Choose department...</calcite-option>
            <calcite-option-group label="Engineering">
              <calcite-option value="frontend">Frontend Development</calcite-option>
              <calcite-option value="backend">Backend Development</calcite-option>
              <calcite-option value="devops">DevOps</calcite-option>
              <calcite-option value="qa">Quality Assurance</calcite-option>
            </calcite-option-group>
            <calcite-option-group label="Design">
              <calcite-option value="ux">UX Design</calcite-option>
              <calcite-option value="ui">UI Design</calcite-option>
              <calcite-option value="graphic">Graphic Design</calcite-option>
            </calcite-option-group>
            <calcite-option-group label="Business">
              <calcite-option value="sales">Sales</calcite-option>
              <calcite-option value="marketing">Marketing</calcite-option>
              <calcite-option value="hr">Human Resources</calcite-option>
            </calcite-option-group>
          </calcite-select>
        </calcite-label>
        
        <calcite-label>
          Experience Level
          <calcite-select>
            <calcite-option value="" disabled selected>Select experience...</calcite-option>
            <calcite-option value="entry">Entry Level (0-2 years)</calcite-option>
            <calcite-option value="mid">Mid Level (3-5 years)</calcite-option>
            <calcite-option value="senior">Senior Level (6-10 years)</calcite-option>
            <calcite-option value="lead">Lead (10+ years)</calcite-option>
          </calcite-select>
        </calcite-label>
        
        <calcite-label>
          Time Zone
          <calcite-select>
            <calcite-option value="" disabled selected>Select timezone...</calcite-option>
            <calcite-option value="est">Eastern Time (EST)</calcite-option>
            <calcite-option value="cst">Central Time (CST)</calcite-option>
            <calcite-option value="mst">Mountain Time (MST)</calcite-option>
            <calcite-option value="pst">Pacific Time (PST)</calcite-option>
            <calcite-option value="utc">UTC</calcite-option>
          </calcite-select>
        </calcite-label>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'This select is disabled',
  },
};