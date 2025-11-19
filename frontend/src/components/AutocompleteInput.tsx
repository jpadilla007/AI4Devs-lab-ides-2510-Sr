import React, { useState, useEffect, useRef } from 'react';
import './AutocompleteInput.css';

interface AutocompleteInputProps<T> {
  value: string;
  onChange: (value: string) => void;
  onSelect?: (item: T | null) => void;
  options: T[];
  getLabel: (item: T) => string;
  getValue?: (item: T) => string | number;
  placeholder?: string;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

function AutocompleteInput<T extends { id: number }>({
  value,
  onChange,
  onSelect,
  options,
  getLabel,
  getValue,
  placeholder,
  label,
  error,
  required = false,
  disabled = false,
}: AutocompleteInputProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState<T[]>(options);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      const filtered = options.filter((item) =>
        getLabel(item).toLowerCase().includes(value.toLowerCase())
      );
      setFilteredOptions(filtered.slice(0, 10)); // Limit to 10 results
    } else {
      setFilteredOptions(options.slice(0, 10));
    }
  }, [value, options, getLabel]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setIsOpen(true);
    if (onSelect) {
      onSelect(null);
    }
  };

  const handleSelect = (item: T) => {
    onChange(getLabel(item));
    if (onSelect) {
      onSelect(item);
    }
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleInputFocus = () => {
    setIsOpen(true);
  };

  return (
    <div className="autocomplete-container">
      {label && (
        <label className="autocomplete-label">
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      <div className="autocomplete-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          disabled={disabled}
          className={`autocomplete-input ${error ? 'error' : ''}`}
          aria-describedby={error ? 'autocomplete-error' : undefined}
          aria-invalid={!!error}
          aria-autocomplete="list"
        />
        {isOpen && filteredOptions.length > 0 && (
          <div ref={dropdownRef} className="autocomplete-dropdown" role="listbox">
            {filteredOptions.map((item) => (
              <div
                key={item.id}
                className="autocomplete-option"
                onClick={() => handleSelect(item)}
                role="option"
                aria-selected={getLabel(item) === value}
              >
                {getLabel(item)}
              </div>
            ))}
          </div>
        )}
      </div>
      {error && (
        <span id="autocomplete-error" className="error-message" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default AutocompleteInput;

