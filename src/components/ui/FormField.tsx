'use client';

import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface LabelProps {
  htmlFor?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function Label({ htmlFor, required, children }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-300 mb-1.5">
      {children}
      {required && <span className="text-orange-400 ml-0.5">*</span>}
    </label>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { error?: string };

export function Input({ className, error, ...props }: InputProps) {
  return (
    <div>
      <input
        className={clsx(
          'w-full bg-white/6 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all',
          error
            ? 'border-red-500/50 focus:ring-red-500/30 focus:border-red-500'
            : 'border-white/10 focus:ring-orange-500/30 focus:border-orange-500/50',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { error?: string };

export function Select({ className, error, children, ...props }: SelectProps) {
  return (
    <div>
      <select
        className={clsx(
          'w-full bg-white/6 border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 transition-all appearance-none',
          error
            ? 'border-red-500/50 focus:ring-red-500/30 focus:border-red-500'
            : 'border-white/10 focus:ring-orange-500/30 focus:border-orange-500/50',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string };

export function Textarea({ className, error, ...props }: TextareaProps) {
  return (
    <div>
      <textarea
        className={clsx(
          'w-full bg-white/6 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all resize-none',
          error
            ? 'border-red-500/50 focus:ring-red-500/30 focus:border-red-500'
            : 'border-white/10 focus:ring-orange-500/30 focus:border-orange-500/50',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

interface CheckboxProps {
  id: string;
  label: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function Checkbox({ id, label, description, checked, onChange }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-start gap-3 cursor-pointer group">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/6 text-orange-500 focus:ring-orange-500/30 cursor-pointer"
      />
      <div>
        <p className="text-sm text-gray-200 font-medium group-hover:text-white transition-colors">
          {label}
        </p>
        {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
      </div>
    </label>
  );
}
