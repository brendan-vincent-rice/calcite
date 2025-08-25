// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react-vite';
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';

const CalcitePaginationComponent = ({ ...args }) => {
  return (
    <calcite-pagination
      disabled={args.disabled}
      group-separator={args.groupSeparator}
      number-button-type={args.numberButtonType}
      page-size={args.pageSize}
      scale={args.scale}
      start-item={args.startItem}
      total-items={args.totalItems}
    />
  );
};

const meta = {
  title: 'Calcite/Pagination',
  component: CalcitePaginationComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'When true, interaction is prevented',
    },
    groupSeparator: {
      control: 'text',
      description: 'Number group separator for locale formatting',
    },
    numberButtonType: {
      control: 'select',
      options: ['numeric', 'icon'],
      description: 'Style of number buttons',
    },
    pageSize: {
      control: 'number',
      description: 'Number of items per page',
    },
    scale: {
      control: 'select',
      options: ['s', 'm', 'l'],
      description: 'Specifies the size of the pagination',
    },
    startItem: {
      control: 'number',
      description: 'Index of the first item on current page (1-based)',
    },
    totalItems: {
      control: 'number',
      description: 'Total number of items',
    },
  },
  args: {
    disabled: false,
    groupSeparator: ',',
    numberButtonType: 'numeric',
    pageSize: 20,
    scale: 'm',
    startItem: 1,
    totalItems: 100,
  },
} satisfies Meta<typeof CalcitePaginationComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LargeDataset: Story = {
  args: {
    totalItems: 1000,
    pageSize: 25,
    startItem: 101,
  },
};

export const SmallDataset: Story = {
  args: {
    totalItems: 15,
    pageSize: 5,
    startItem: 11,
  },
};

export const ButtonTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h4>Numeric Buttons</h4>
        <calcite-pagination
          number-button-type="numeric"
          total-items={200}
          page-size={20}
          start-item={41}
        />
      </div>
      
      <div>
        <h4>Icon Buttons</h4>
        <calcite-pagination
          number-button-type="icon"
          total-items={200}
          page-size={20}
          start-item={41}
        />
      </div>
    </div>
  ),
};

export const Scales: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h4>Small Scale</h4>
        <calcite-pagination
          scale="s"
          total-items={100}
          page-size={10}
          start-item={21}
        />
      </div>
      
      <div>
        <h4>Medium Scale</h4>
        <calcite-pagination
          scale="m"
          total-items={100}
          page-size={10}
          start-item={21}
        />
      </div>
      
      <div>
        <h4>Large Scale</h4>
        <calcite-pagination
          scale="l"
          total-items={100}
          page-size={10}
          start-item={21}
        />
      </div>
    </div>
  ),
};

export const TablePagination: Story = {
  render: () => (
    <div style={{ width: '600px' }}>
      <h4>Employee Directory</h4>
      <div style={{ 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: 'white'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f8f9fa' }}>
            <tr>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Department</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Location</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>John Smith</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>Engineering</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>San Francisco</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>
                <calcite-chip scale="s" kind="brand">Active</calcite-chip>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>Sarah Johnson</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>Design</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>New York</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>
                <calcite-chip scale="s" kind="brand">Active</calcite-chip>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>Mike Davis</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>Marketing</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>Chicago</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #f0f0f0' }}>
                <calcite-chip scale="s">Inactive</calcite-chip>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '12px' }}>Lisa Wilson</td>
              <td style={{ padding: '12px' }}>Sales</td>
              <td style={{ padding: '12px' }}>Austin</td>
              <td style={{ padding: '12px' }}>
                <calcite-chip scale="s" kind="brand">Active</calcite-chip>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div style={{ 
          padding: '16px', 
          borderTop: '1px solid #ddd', 
          backgroundColor: '#f8f9fa',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ fontSize: '14px', color: '#666' }}>
            Showing 1-4 of 237 employees
          </div>
          <calcite-pagination
            total-items={237}
            page-size={4}
            start-item={1}
            scale="s"
          />
        </div>
      </div>
    </div>
  ),
};

export const SearchResults: Story = {
  render: () => (
    <div style={{ width: '500px' }}>
      <h4>Search Results</h4>
      <div style={{ marginBottom: '16px' }}>
        <calcite-input icon="search" placeholder="Search articles..." value="javascript" />
      </div>
      
      <div style={{ marginBottom: '16px', fontSize: '14px', color: '#666' }}>
        Found 1,247 results for "javascript"
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
        <div style={{ padding: '16px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>
            <a href="#" style={{ color: '#1976d2', textDecoration: 'none' }}>
              Modern JavaScript Development Practices
            </a>
          </h4>
          <p style={{ margin: '0 0 8px 0', color: '#666' }}>
            Learn about the latest JavaScript features and best practices for modern web development...
          </p>
          <div style={{ fontSize: '12px', color: '#999' }}>
            Published 2 days ago • 5 min read
          </div>
        </div>
        
        <div style={{ padding: '16px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>
            <a href="#" style={{ color: '#1976d2', textDecoration: 'none' }}>
              JavaScript Frameworks Comparison 2024
            </a>
          </h4>
          <p style={{ margin: '0 0 8px 0', color: '#666' }}>
            A comprehensive comparison of popular JavaScript frameworks including React, Vue, and Angular...
          </p>
          <div style={{ fontSize: '12px', color: '#999' }}>
            Published 1 week ago • 12 min read
          </div>
        </div>
        
        <div style={{ padding: '16px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 8px 0' }}>
            <a href="#" style={{ color: '#1976d2', textDecoration: 'none' }}>
              Async/Await vs Promises in JavaScript
            </a>
          </h4>
          <p style={{ margin: '0 0 8px 0', color: '#666' }}>
            Understanding the differences between async/await and promises for better asynchronous code...
          </p>
          <div style={{ fontSize: '12px', color: '#999' }}>
            Published 3 weeks ago • 8 min read
          </div>
        </div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <calcite-pagination
          total-items={1247}
          page-size={3}
          start-item={1}
        />
      </div>
    </div>
  ),
};

export const ProductCatalog: Story = {
  render: () => (
    <div style={{ width: '700px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h4 style={{ margin: 0 }}>Product Catalog</h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '14px', color: '#666' }}>Items per page:</span>
          <calcite-select scale="s" style={{ width: '80px' }}>
            <calcite-option value="12">12</calcite-option>
            <calcite-option value="24" selected>24</calcite-option>
            <calcite-option value="48">48</calcite-option>
          </calcite-select>
        </div>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
        gap: '16px',
        marginBottom: '24px'
      }}>
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '12px',
            textAlign: 'center',
            backgroundColor: 'white'
          }}>
            <div style={{
              width: '100%',
              height: '100px',
              backgroundColor: '#f0f0f0',
              borderRadius: '4px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#666'
            }}>
              Product {i}
            </div>
            <h5 style={{ margin: '0 0 4px 0', fontSize: '14px' }}>Product Name {i}</h5>
            <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#666' }}>$29.99</p>
            <calcite-button scale="s" width="full">Add to Cart</calcite-button>
          </div>
        ))}
      </div>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '16px 0',
        borderTop: '1px solid #e0e0e0'
      }}>
        <div style={{ fontSize: '14px', color: '#666' }}>
          Showing 1-24 of 486 products
        </div>
        <calcite-pagination
          total-items={486}
          page-size={24}
          start-item={1}
        />
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    totalItems: 100,
    pageSize: 10,
    startItem: 21,
  },
};