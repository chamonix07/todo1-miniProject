import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Checkbox from './Checkbox';

describe('Checkbox Component', () => {
  it('renders checkbox with unchecked state', () => {
    render(<Checkbox checked={false} onChange={() => {}} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  it('renders checkbox with checked state', () => {
    render(<Checkbox checked={true} onChange={() => {}} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('renders checked icon when checked is true', () => {
    const { container } = render(<Checkbox checked={true} onChange={() => {}} />);
    expect(container.querySelector('.anticon-check')).toBeInTheDocument();
  });

  it('does not render checked icon when checked is false', () => {
    const { container } = render(<Checkbox checked={false} onChange={() => {}} />);
    expect(container.querySelector('.anticon-check')).not.toBeInTheDocument();
  });

  it('calls onChange when clicked', () => {
    const handleChange = vi.fn();
    render(<Checkbox checked={false} onChange={handleChange} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    render(<Checkbox checked={false} onChange={() => {}} disabled />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });

  it('applies disabled attribute correctly', () => {
    const handleChange = vi.fn();
    render(<Checkbox checked={false} onChange={handleChange} disabled />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
    expect(checkbox).toHaveAttribute('disabled');
  });

  it('matches snapshot - unchecked', () => {
    const { container } = render(<Checkbox checked={false} onChange={() => {}} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot - checked', () => {
    const { container } = render(<Checkbox checked={true} onChange={() => {}} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
