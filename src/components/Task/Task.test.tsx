import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Task from './Task';

// Mock Ant Design components
vi.mock('antd', () => ({
  Popconfirm: ({ children }: any) => <div>{children}</div>,
  message: {
    loading: vi.fn(() => Promise.resolve()),
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('Task Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    completed: false,
    userId: 1,
  };

  const mockOnToggle = vi.fn();
  const mockOnDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders task with title', () => {
    render(<Task todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
  });

  it('renders checkbox', () => {
    render(<Task todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
  });

  it('shows checkbox as unchecked when not completed', () => {
    render(<Task todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
  });

  it('shows checkbox as checked when completed', () => {
    const completedTodo = { ...mockTodo, completed: true };
    render(<Task todo={completedTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  it('applies completed style when todo is done', () => {
    const completedTodo = { ...mockTodo, completed: true };
    const { container } = render(<Task todo={completedTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    expect(container.querySelector('.task-title.completed')).toBeInTheDocument();
  });

  it('matches snapshot - incomplete task', () => {
    const { container } = render(<Task todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot - completed task', () => {
    const completedTodo = { ...mockTodo, completed: true };
    const { container } = render(<Task todo={completedTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
