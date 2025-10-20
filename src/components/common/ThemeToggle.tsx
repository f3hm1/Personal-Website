'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle(){
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(()=> setMounted(true), []);
  if(!mounted) return null;
  const current = theme === 'system' ? systemTheme : theme;
  return (
    <button onClick={()=> setTheme(current === 'dark' ? 'light' : 'dark')} className='cursor-pointer p-2 rounded-full hover:bg-red-500 dark:hover:bg-blue-400'>
      {current === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
