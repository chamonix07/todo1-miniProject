import React from 'react';
import { DeleteOutlined } from '@ant-design/icons';
import { Popconfirm } from 'antd';
import Checkbox from '../Checkbox/Checkbox';
import Button from '../Button/Button';
import { Todo } from '../../types';
import './Task.css';

interface TaskProps {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

const Task: React.FC<TaskProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="task-item">
      <div className="task-content">
        <Checkbox
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        <span className={`task-title ${todo.completed ? 'completed' : ''}`}>
          {todo.title}
        </span>
      </div>
      <Popconfirm
        placement="top"
        title="Hapus tugas ini?"
        description="Apakah Anda yakin ingin menghapus tugas ini?"
        onConfirm={() => onDelete(todo.id)}
        okText="Ya"
        cancelText="Tidak"
        okButtonProps={{ 
          className: 'popconfirm-ok-btn',
          style: { backgroundColor: '#8D84FA', borderColor: '#8D84FA' } 
        }}
        cancelButtonProps={{ 
          className: 'popconfirm-cancel-btn',
          style: { backgroundColor: '#FFFFFF', borderColor: '#5E60CE', color: '#5E60CE' } 
        }}
      >
        <span>
          <Button
            variant="danger"
            icon={<DeleteOutlined />}
          />
        </span>
      </Popconfirm>
    </div>
  );
};

export default Task;
