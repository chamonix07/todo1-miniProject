import React from 'react';
import { DownOutlined, LogoutOutlined, UserOutlined, SunOutlined, MoonOutlined, LoginOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';
import type { MenuProps } from 'antd';
import './ProfileMenu.css';

interface ProfileMenuProps {
  userName?: string;
  themeMode: 'light' | 'dark';
  onLogout?: () => void;
  onThemeToggle: () => void;
  onSignIn?: () => void;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ userName, themeMode, onLogout, onThemeToggle, onSignIn }) => {
  const items: MenuProps['items'] = userName ? [
    {
      key: 'profile',
      label: 'Profile',
      icon: <UserOutlined />,
    },
    {
      key: 'theme',
      label: themeMode === 'light' ? 'Dark Mode' : 'Light Mode',
      icon: themeMode === 'light' ? <MoonOutlined /> : <SunOutlined />,
      onClick: onThemeToggle,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      danger: true,
      onClick: onLogout,
    },
  ] : [
    {
      key: 'theme',
      label: themeMode === 'light' ? 'Dark Mode' : 'Light Mode',
      icon: themeMode === 'light' ? <MoonOutlined /> : <SunOutlined />,
      onClick: onThemeToggle,
    },
    {
      type: 'divider',
    },
    {
      key: 'signin',
      label: 'Sign In',
      icon: <LoginOutlined />,
      onClick: onSignIn,
    },
  ];

  return (
    <Dropdown
      menu={{ items }}
      placement="bottomRight"
      trigger={['click']}
    >
      <div className="profile-menu-trigger">
        <Space>
          <span className="profile-name">{userName ? `Halo, ${userName}` : 'Menu'}</span>
          <DownOutlined className="profile-arrow" />
        </Space>
      </div>
    </Dropdown>
  );
};

export default ProfileMenu;
