// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteSliderComponent = ({ ...args }) => {
  return (
    <calcite-slider
      disabled={args.disabled}
      label={args.label}
      label-handles={args.labelHandles}
      label-ticks={args.labelTicks}
      max={args.max}
      min={args.min}
      page-step={args.pageStep}
      precise={args.precise}
      scale={args.scale}
      snap={args.snap}
      step={args.step}
      ticks={args.ticks}
      value={args.value}
      min-value={args.minValue}
      max-value={args.maxValue}
    />
  );
};

const meta = {
  title: 'Calcite/Slider',
  component: CalciteSliderComponent,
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
      description: 'Accessible label for the slider',
    },
    labelHandles: {
      control: 'boolean',
      description: 'When true, displays labels on handles',
    },
    labelTicks: {
      control: 'boolean',
      description: 'When true, displays labels on ticks',
    },
    max: {
      control: 'number',
      description: 'Maximum value of the slider',
    },
    min: {
      control: 'number',
      description: 'Minimum value of the slider',
    },
    pageStep: {
      control: 'number',
      description: 'Page step increment',
    },
    precise: {
      control: 'boolean',
      description: 'When true, displays precise decimal values',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the slider',
    },
    snap: {
      control: 'boolean',
      description: 'When true, snaps to step increments',
    },
    step: {
      control: 'number',
      description: 'Step increment for the slider',
    },
    ticks: {
      control: 'number',
      description: 'Number of tick marks to display',
    },
    value: {
      control: 'number',
      description: 'Current value of the slider',
    },
    minValue: {
      control: 'number',
      description: 'Minimum value for range slider',
    },
    maxValue: {
      control: 'number',
      description: 'Maximum value for range slider',
    },
  },
  args: {
    disabled: false,
    label: 'Slider control',
    labelHandles: false,
    labelTicks: false,
    max: 100,
    min: 0,
    pageStep: 10,
    precise: false,
    scale: 'm',
    snap: false,
    step: 1,
    ticks: 0,
    value: 50,
    minValue: undefined,
    maxValue: undefined,
  },
} satisfies Meta<typeof CalciteSliderComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTicks: Story = {
  args: {
    ticks: 10,
    labelTicks: true,
    max: 100,
    min: 0,
    value: 50,
  },
};

export const WithHandleLabels: Story = {
  args: {
    labelHandles: true,
    value: 75,
  },
};

export const RangeSlider: Story = {
  args: {
    minValue: 20,
    maxValue: 80,
    value: undefined,
    labelHandles: true,
  },
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '300px' }}>
      <div>
        <h4>Small Scale</h4>
        <calcite-slider scale="s" min={0} max={100} value={30} />
      </div>
      
      <div>
        <h4>Medium Scale</h4>
        <calcite-slider scale="m" min={0} max={100} value={50} />
      </div>
      
      <div>
        <h4>Large Scale</h4>
        <calcite-slider scale="l" min={0} max={100} value={70} />
      </div>
    </div>
  ),
};

export const VolumeControl: Story = {
  render: () => (
    <div style={{ width: '300px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <calcite-icon icon="volume" />
        Volume Control
      </h4>
      <calcite-slider
        min={0}
        max={100}
        value={65}
        label-handles
        ticks={10}
        step={5}
        snap
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666', marginTop: '8px' }}>
        <span>Muted</span>
        <span>Max</span>
      </div>
    </div>
  ),
};

export const PriceRange: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Price Range Filter</h4>
      <calcite-slider
        min={0}
        max={1000}
        min-value={150}
        max-value={750}
        label-handles
        ticks={10}
        step={50}
        snap
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666', marginTop: '8px' }}>
        <span>$0</span>
        <span>$1,000</span>
      </div>
    </div>
  ),
};

export const TemperatureControl: Story = {
  render: () => (
    <div style={{ width: '350px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <calcite-icon icon="thermometer" />
        Temperature Setting
      </h4>
      <calcite-slider
        min={60}
        max={80}
        value={72}
        label-handles
        precise
        step={0.5}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666', marginTop: '8px' }}>
        <span>60°F</span>
        <span>80°F</span>
      </div>
      <p style={{ fontSize: '14px', color: '#666', margin: '12px 0 0 0' }}>
        Adjust your preferred temperature with precision control.
      </p>
    </div>
  ),
};

export const ProgressIndicator: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Upload Progress</h4>
      <calcite-slider
        min={0}
        max={100}
        value={73}
        disabled
        label-handles
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
        <span style={{ fontSize: '14px', color: '#666' }}>Uploading files...</span>
        <span style={{ fontSize: '14px', fontWeight: 'bold' }}>73%</span>
      </div>
    </div>
  ),
};

export const ImageOpacity: Story = {
  render: () => (
    <div style={{ width: '300px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Image Opacity</h4>
      <div style={{ 
        width: '100%', 
        height: '100px', 
        backgroundColor: '#ddd',
        backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        position: 'relative',
        marginBottom: '16px',
        borderRadius: '4px'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: '#2196F3',
          opacity: 0.6,
          borderRadius: '4px'
        }} />
      </div>
      
      <calcite-slider
        min={0}
        max={1}
        value={0.6}
        step={0.1}
        precise
        label-handles
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666', marginTop: '8px' }}>
        <span>Transparent</span>
        <span>Opaque</span>
      </div>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <div>
        <h4>Normal</h4>
        <calcite-slider min={0} max={100} value={40} />
      </div>
      
      <div>
        <h4>Disabled</h4>
        <calcite-slider min={0} max={100} value={60} disabled />
      </div>
      
      <div>
        <h4>With Snapping</h4>
        <calcite-slider min={0} max={100} value={50} step={10} snap ticks={10} />
      </div>
    </div>
  ),
};