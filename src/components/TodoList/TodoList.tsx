import React, { memo, useMemo } from 'react';
import { FileAddOutlined } from '@ant-design/icons';
import Task from '../Task/Task';
import { Todo } from '../../types';
import './TodoList.css';

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
  loading?: boolean;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, loading }) => {
  const { completedCount, totalCount } = useMemo(() => {
    const completed = todos.filter(todo => todo.completed).length;
    return {
      completedCount: completed,
      totalCount: todos.length
    };
  }, [todos]);

  const emptyIcon = useMemo(() => <FileAddOutlined className="empty-icon" />, []);

  if (loading) {
    return (
      <div className="todo-list-container">
        <div className="todo-list-header">
          <div className="stat">
            <span className="stat-label created">Belum Selesai</span>
            <span className="stat-badge created">0</span>
          </div>
          <div className="stat">
            <span className="stat-label done">Selesai</span>
            <span className="stat-badge done">0 dari 0</span>
          </div>
        </div>
        <div className="loading-state">Loading...</div>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="todo-list-container">
        <div className="todo-list-header">
          <div className="stat">
            <span className="stat-label created">Belum Selesai</span>
            <span className="stat-badge created">0</span>
          </div>
          <div className="stat">
            <span className="stat-label done">Selesai</span>
            <span className="stat-badge done">0 dari 0</span>
          </div>
        </div>
        <div className="empty-state">
          {emptyIcon}
          <p className="empty-text">
            <strong>Belum ada tugas saat ini</strong>
          </p>
          <p className="empty-subtext">
            Buat tugas dan mulai kelola form di atas
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      <div className="todo-list-header">
        <div className="stat">
          <span className="stat-label created">Belum Selesai</span>
          <span className="stat-badge created">{totalCount - completedCount}</span>
        </div>
        <div className="stat">
          <span className="stat-label done">Selesai</span>
          <span className="stat-badge done">{completedCount} dari {totalCount}</span>
        </div>
      </div>
      <div className="todo-list">
        {todos.map(todo => (
          <Task
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default memo(TodoList);
