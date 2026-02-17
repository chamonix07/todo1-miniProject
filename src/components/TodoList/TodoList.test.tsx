import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TodoList from './TodoList';

describe('TodoList Component', () => {
  const mockTodos = [
    { id: 1, title: 'Todo 1', completed: false, userId: 1 },
    { id: 2, title: 'Todo 2', completed: true, userId: 1 },
    { id: 3, title: 'Todo 3', completed: false, userId: 1 },
  ];

  const mockOnToggle = vi.fn();
  const mockOnDelete = vi.fn();

  it('renders loading state', () => {
    render(<TodoList todos={[]} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={true} />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders empty state when no todos', () => {
    render(<TodoList todos={[]} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={false} />);
    expect(screen.getByText(/belum ada tugas/i)).toBeInTheDocument();
  });

  it('renders list of todos', () => {
    render(<TodoList todos={mockTodos} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={false} />);
    
    expect(screen.getByText('Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Todo 2')).toBeInTheDocument();
    expect(screen.getByText('Todo 3')).toBeInTheDocument();
  });

  it('displays correct todo statistics', () => {
    render(<TodoList todos={mockTodos} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={false} />);
    
    // 1 completed out of 3 total = 2 incomplete
    expect(screen.getByText(/belum selesai/i)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument(); // Incomplete count
    expect(screen.getByText(/1 dari 3/i)).toBeInTheDocument(); // Completed count
  });

  it('matches snapshot with todos', () => {
    const { container } = render(
      <TodoList todos={mockTodos} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={false} />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot - empty state', () => {
    const { container } = render(
      <TodoList todos={[]} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={false} />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot - loading state', () => {
    const { container } = render(
      <TodoList todos={[]} onToggle={mockOnToggle} onDelete={mockOnDelete} loading={true} />
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
