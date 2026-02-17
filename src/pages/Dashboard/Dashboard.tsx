import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { PlusOutlined } from '@ant-design/icons';
import { message } from 'antd';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import TodoList from '../../components/TodoList/TodoList';
import ProfileMenu from '../../components/ProfileMenu/ProfileMenu';
import logoImage from '../../assets/logoTodo.png';
import { fetchTodos, addTodo, deleteTodo, toggleTodo } from '../../store/actions/todoActions';
import { logout } from '../../store/actions/authActions';
import { toggleTheme } from '../../store/actions/themeActions';
import { RootState } from '../../store/types';
import { Todo } from '../../types';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [messageApi, contextHolder] = message.useMessage();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { todos, loading } = useSelector((state: RootState) => state.todos);
  const { user } = useSelector((state: RootState) => state.auth);
  const { mode } = useSelector((state: RootState) => state.theme);

  useEffect(() => {
    if (user) {
      dispatch(fetchTodos(user.id) as any);
    }
  }, [dispatch, user]);

  const handleAddTodo = () => {
    const title = newTodoTitle.trim();
    
    if (!title) {
      messageApi.error('Todo tidak boleh kosong');
      return;
    }
    
    if (title.length < 3) {
      messageApi.warning('Todo harus minimal 3 karakter');
      return;
    }
    
    dispatch(addTodo(title, user?.id) as any);
    setNewTodoTitle('');
    messageApi.success('Todo berhasil ditambahkan');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const handleToggle = (todo: Todo) => {
    dispatch(toggleTodo(todo) as any);
  };

  const handleDelete = (id: number) => {
    messageApi
      .open({
        type: 'loading',
        content: 'Menghapus todo...',
        duration: 1,
      })
      .then(() => {
        dispatch(deleteTodo(id) as any);
        return messageApi.success('Todo berhasil dihapus', 2);
      });
  };

  const handleLogout = () => {
    dispatch(logout() as any);
    messageApi.success('Logout berhasil');
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme() as any);
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  return (
    <>
      {contextHolder}
      <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-actions">
          <ProfileMenu 
            userName={user?.name}
            themeMode={mode}
            onLogout={handleLogout}
            onThemeToggle={handleThemeToggle}
            onSignIn={handleSignIn}
          />
        </div>
        
        <div className="header-content">
          <img src={logoImage} alt="Todo Logo" className="logo" />
        </div>
      </header>

      <main className="dashboard-main">
        <div className="add-todo-section">
          <Input
            placeholder="Tambah tugas baru"
            value={newTodoTitle}
            onChange={setNewTodoTitle}
            onKeyPress={handleKeyPress}
          />
          <Button
            onClick={handleAddTodo}
            variant="primary"
            icon={<PlusOutlined />}
          >
            Tambah
          </Button>
        </div>

        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
          loading={loading}
        />  
      </main>
    </div>
    </>
  );
};

export default Dashboard;
