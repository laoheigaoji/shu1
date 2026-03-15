import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, ClipboardList, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const BottomNav = () => {
  const navItems = [
    { icon: Home, label: '主页', path: '/' },
    { icon: MessageSquare, label: '消息', path: '/messages' },
    { icon: ClipboardList, label: '订单', path: '/orders' },
    { icon: User, label: '我的', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center h-12 pb-safe z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center justify-center w-full h-full space-y-0.5 transition-colors',
              isActive ? 'text-[#2196F3]' : 'text-gray-400'
            )
          }
        >
          <item.icon size={18} />
          <span className="text-[9px] font-bold">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
