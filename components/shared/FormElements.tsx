import React from 'react';

// ===== FORMINPUT =====
interface FormInputProps {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

export function FormInput({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  required = false,
}: FormInputProps) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  );
}

// ===== FORMTEXTAREA =====
interface FormTextareaProps {
  label: string;
  id: string;
  rows?: number;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

export function FormTextarea({
  label,
  id,
  rows = 3,
  placeholder = '',
  value,
  onChange,
  required = false,
}: FormTextareaProps) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  );
}

// ===== FORMSELECT =====
interface FormSelectProps {
  label: string;
  id: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

export function FormSelect({
  label,
  id,
  options,
  value,
  onChange,
  required = false,
}: FormSelectProps) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      >
        <option value="">Select option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ===== CHIPSELECTOR =====
interface ChipSelectorProps {
  options: string[];
  selected: string[];
  onChange: (option: string) => void;
}

export function ChipSelector({ options, selected, onChange }: ChipSelectorProps) {
  return (
    <div className="category-chips">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`category-chip ${selected.includes(opt) ? 'selected' : ''}`}
          onClick={() => onChange(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

// ===== CHECKBOXCARDGRID =====
interface CheckboxCardGridProps {
  options: string[];
  selected: string[];
  onChange: (option: string) => void;
}

export function CheckboxCardGrid({ options, selected, onChange }: CheckboxCardGridProps) {
  return (
    <div className="checkbox-grid">
      {options.map((opt) => {
        const isChecked = selected.includes(opt);
        return (
          <div
            key={opt}
            className={`checkbox-card ${isChecked ? 'checked' : ''}`}
            onClick={() => onChange(opt)}
          >
            <div className="checkbox-box">
              {isChecked ? '✓' : ''}
            </div>
            <span className="checkbox-label">{opt}</span>
          </div>
        );
      })}
    </div>
  );
}

// ===== TOGGLESWITCH =====
interface ToggleSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({ label, checked, onChange }: ToggleSwitchProps) {
  return (
    <div className="toggle-item">
      <span className="toggle-item-label">{label}</span>
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );
}
