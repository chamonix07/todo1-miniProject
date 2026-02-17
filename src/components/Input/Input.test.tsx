import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Input from './Input';

describe('Input Component', () => {
  it('renders input with placeholder', () => {
    render(<Input placeholder="Enter text" value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('displays the correct value', () => {
    render(<Input placeholder="Test" value="Hello World" onChange={() => {}} />);
    const input = screen.getByPlaceholderText('Test') as HTMLInputElement;
    expect(input.value).toBe('Hello World');
  });

  it('calls onChange when user types', async () => {
    const handleChange = vi.fn();
    render(<Input placeholder="Test" value="" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText('Test');
    await userEvent.type(input, 'Test');
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('applies correct type attribute', () => {
    const { rerender } = render(<Input type="text" placeholder="Text" value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Text')).toHaveAttribute('type', 'text');
    
    rerender(<Input type="password" placeholder="Password" value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Password')).toHaveAttribute('type', 'password');
    
    rerender(<Input type="email" placeholder="Email" value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Email')).toHaveAttribute('type', 'email');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Input placeholder="Disabled" value="" onChange={() => {}} disabled />);
    expect(screen.getByPlaceholderText('Disabled')).toBeDisabled();
  });

  it('does not call onChange when disabled', async () => {
    const handleChange = vi.fn();
    render(<Input placeholder="Test" value="" onChange={handleChange} disabled />);
    
    const input = screen.getByPlaceholderText('Test');
    await userEvent.type(input, 'Test');
    
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('matches snapshot', () => {
    const { container } = render(<Input placeholder="Snapshot" value="Test" onChange={() => {}} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
