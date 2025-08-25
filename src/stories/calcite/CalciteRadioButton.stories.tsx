// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalciteRadioButtonComponent = ({ ...args }) => {
  return (
    <calcite-radio-button
      checked={args.checked}
      disabled={args.disabled}
      hidden={args.hidden}
      name={args.name}
      required={args.required}
      scale={args.scale}
      value={args.value}
    >
      {args.children}
    </calcite-radio-button>
  );
};

const meta = {
  title: 'Calcite/Radio Button',
  component: CalciteRadioButtonComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'When true, the radio button is checked',
    },
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    hidden: {
      control: 'boolean',
      description: 'When true, the radio button is hidden',
    },
    name: {
      control: 'text',
      description: 'Name of the radio button group',
    },
    required: {
      control: 'boolean',
      description: 'When true, the radio button is required',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the radio button',
    },
    value: {
      control: 'text',
      description: 'Value of the radio button',
    },
    children: {
      control: 'text',
      description: 'Radio button label text',
    },
  },
  args: {
    checked: false,
    disabled: false,
    hidden: false,
    name: 'radio-group',
    required: false,
    scale: 'm',
    value: 'option1',
    children: 'Radio button label',
  },
} satisfies Meta<typeof CalciteRadioButtonComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RadioGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <calcite-radio-button name="example-group" value="option1" checked>
        Option 1
      </calcite-radio-button>
      <calcite-radio-button name="example-group" value="option2">
        Option 2
      </calcite-radio-button>
      <calcite-radio-button name="example-group" value="option3">
        Option 3
      </calcite-radio-button>
      <calcite-radio-button name="example-group" value="option4" disabled>
        Option 4 (Disabled)
      </calcite-radio-button>
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <calcite-radio-button scale="s" name="scale-group" value="small">
        Small radio button
      </calcite-radio-button>
      <calcite-radio-button scale="m" name="scale-group" value="medium" checked>
        Medium radio button
      </calcite-radio-button>
      <calcite-radio-button scale="l" name="scale-group" value="large">
        Large radio button
      </calcite-radio-button>
    </div>
  ),
};

export const PaymentMethod: Story = {
  render: () => (
    <div style={{ width: '400px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Select Payment Method</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <calcite-radio-button name="payment" value="credit-card" checked>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <calcite-icon icon="credit-card" scale="s" />
            Credit Card
          </div>
        </calcite-radio-button>
        <calcite-radio-button name="payment" value="paypal">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <calcite-icon icon="globe" scale="s" />
            PayPal
          </div>
        </calcite-radio-button>
        <calcite-radio-button name="payment" value="bank-transfer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <calcite-icon icon="bank" scale="s" />
            Bank Transfer
          </div>
        </calcite-radio-button>
        <calcite-radio-button name="payment" value="apple-pay" disabled>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <calcite-icon icon="mobile" scale="s" />
            Apple Pay (Not Available)
          </div>
        </calcite-radio-button>
      </div>
    </div>
  ),
};

export const ShippingOptions: Story = {
  render: () => (
    <div style={{ width: '500px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Shipping Options</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <calcite-radio-button name="shipping" value="standard" checked>
          <div>
            <div style={{ fontWeight: 'bold' }}>Standard Shipping</div>
            <div style={{ fontSize: '14px', color: '#666' }}>5-7 business days • Free</div>
          </div>
        </calcite-radio-button>
        
        <calcite-radio-button name="shipping" value="express">
          <div>
            <div style={{ fontWeight: 'bold' }}>Express Shipping</div>
            <div style={{ fontSize: '14px', color: '#666' }}>2-3 business days • $9.99</div>
          </div>
        </calcite-radio-button>
        
        <calcite-radio-button name="shipping" value="overnight">
          <div>
            <div style={{ fontWeight: 'bold' }}>Overnight Delivery</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Next business day • $24.99</div>
          </div>
        </calcite-radio-button>
        
        <calcite-radio-button name="shipping" value="pickup">
          <div>
            <div style={{ fontWeight: 'bold' }}>In-Store Pickup</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Ready in 2 hours • Free</div>
          </div>
        </calcite-radio-button>
      </div>
    </div>
  ),
};

export const PreferencesForm: Story = {
  render: () => (
    <div style={{ width: '600px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 24px 0' }}>User Preferences</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <h4 style={{ margin: '0 0 12px 0' }}>Email Notifications</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <calcite-radio-button name="email-freq" value="daily" checked>
              Daily digest
            </calcite-radio-button>
            <calcite-radio-button name="email-freq" value="weekly">
              Weekly summary
            </calcite-radio-button>
            <calcite-radio-button name="email-freq" value="monthly">
              Monthly newsletter only
            </calcite-radio-button>
            <calcite-radio-button name="email-freq" value="none">
              No email notifications
            </calcite-radio-button>
          </div>
        </div>
        
        <div>
          <h4 style={{ margin: '0 0 12px 0' }}>Theme Preference</h4>
          <div style={{ display: 'flex', gap: '24px' }}>
            <calcite-radio-button name="theme" value="light" checked>
              Light theme
            </calcite-radio-button>
            <calcite-radio-button name="theme" value="dark">
              Dark theme
            </calcite-radio-button>
            <calcite-radio-button name="theme" value="auto">
              Auto (system)
            </calcite-radio-button>
          </div>
        </div>
        
        <div>
          <h4 style={{ margin: '0 0 12px 0' }}>Language</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <calcite-radio-button name="language" value="en" checked>
              English
            </calcite-radio-button>
            <calcite-radio-button name="language" value="es">
              Español
            </calcite-radio-button>
            <calcite-radio-button name="language" value="fr">
              Français
            </calcite-radio-button>
            <calcite-radio-button name="language" value="de">
              Deutsch
            </calcite-radio-button>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <calcite-radio-button name="states" value="unchecked">
        Unchecked
      </calcite-radio-button>
      <calcite-radio-button name="states" value="checked" checked>
        Checked
      </calcite-radio-button>
      <calcite-radio-button name="states" value="disabled" disabled>
        Disabled
      </calcite-radio-button>
      <calcite-radio-button name="states" value="disabled-checked" disabled checked>
        Disabled & Checked
      </calcite-radio-button>
    </div>
  ),
};

export const InlineLayout: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Select Size</h4>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <calcite-radio-button name="size" value="xs">XS</calcite-radio-button>
        <calcite-radio-button name="size" value="s">S</calcite-radio-button>
        <calcite-radio-button name="size" value="m" checked>M</calcite-radio-button>
        <calcite-radio-button name="size" value="l">L</calcite-radio-button>
        <calcite-radio-button name="size" value="xl">XL</calcite-radio-button>
        <calcite-radio-button name="size" value="xxl">XXL</calcite-radio-button>
      </div>
    </div>
  ),
};