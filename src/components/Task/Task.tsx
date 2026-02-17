import React, { memo, useCallback, useMemo } from 'react';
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
  const handleToggle = useCallback(() => {
    onToggle(todo);
  }, [todo, onToggle]);

  const handleDelete = useCallback(() => {
    onDelete(todo.id);
  }, [todo.id, onDelete]);

  const deleteIcon = useMemo(() => <DeleteOutlined />, []);

  const okButtonProps = useMemo(() => ({
    className: 'popconfirm-ok-btn',
    style: { backgroundColor: '#8D84FA', borderColor: '#8D84FA' }
  }), []);

  const cancelButtonProps = useMemo(() => ({
    className: 'popconfirm-cancel-btn',
    style: { backgroundColor: '#FFFFFF', borderColor: '#5E60CE', color: '#5E60CE' }
  }), []);

  return (
    <div className="task-item">
      <div className="task-content">
        <Checkbox
          checked={todo.completed}
          onChange={handleToggle}
        />
        <span className={`task-title ${todo.completed ? 'completed' : ''}`}>
          {todo.title}
        </span>
      </div>
      <Popconfirm
        placement="top"
        title="Hapus tugas ini?"
        description="Apakah Anda yakin ingin menghapus tugas ini?"
        onConfirm={handleDelete}
        okText="Ya"
        cancelText="Tidak"
        okButtonProps={okButtonProps}
        cancelButtonProps={cancelButtonProps}
      >
        <span>
          <Button
            variant="danger"
            icon={deleteIcon}
          />
        </span>
      </Popconfirm>
    </div>
  );
};

export default memo(Task);
