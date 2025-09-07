import React, { useEffect, useRef, useState } from 'react';
import './MultiDropdown.css';
import Input from '../Input';
import classNames from 'classnames';
import ArrowDownIcon from '../icons/ArrowDownIcon';
import Text from '../Text/Text';

export type Option = {
  /** Ключ варианта, используется для отправки на бек/использования в коде */
  key: string;
  /** Значение варианта, отображается пользователю */
  value: string;
};

/** Пропсы, которые принимает компонент Dropdown */
export type MultiDropdownProps = {
  className?: string;
  /** Массив возможных вариантов для выбора */
  options: Option[];
  /** Текущие выбранные значения поля, может быть пустым */
  value: Option[];
  /** Callback, вызываемый при выборе варианта */
  onChange: (value: Option[]) => void;
  /** Заблокирован ли дропдаун */
  disabled?: boolean;
  /** Возвращает строку которая будет выводится в инпуте. В случае если опции не выбраны, строка должна отображаться как placeholder. */
  getTitle: (value: Option[]) => string;
};

const MultiDropdown: React.FC<MultiDropdownProps> = ({
  className,
  options,
  value,
  onChange,
  disabled,
  getTitle,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredOptions = options.filter(option => {
    return option.value.toLowerCase().includes(search.toLowerCase())
  });

  const toggleOpen = () => {
    if (!disabled && !isOpen) {
      setIsOpen(true);
    }
  };

  const handleInputChange = (value: string) => {
    setSearch(value);
    setIsOpen(true);
  };

  const handleOptionClick = (option: Option) => {
    if (value.includes(option)) {
      removeOption(option);
    } else {
      onChange([...value, option]);
    }
    setSearch('');
  };

  const removeOption = (optionToRemove: Option) => {
    const selectedValue = value.filter((option) => option.key !== optionToRemove.key);
    onChange(selectedValue);
  };

  const title = getTitle(value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div 
      ref={wrapperRef}
      className={classNames('multi-dropdown', className)}
    >
      <Input
        value={(value.length !== 0 && !isOpen) ? title : search}
        onChange={handleInputChange}
        onClick={toggleOpen}
        disabled={disabled}
        placeholder={value.length === 0 || isOpen ? title : undefined}
        afterSlot={<ArrowDownIcon color='secondary'></ArrowDownIcon>}
      ></Input>

      {isOpen && !disabled && (
        <div className="multi-dropdown__options">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <div
                key={option.key}
                className="multi-dropdown__option"
                onClick={() => handleOptionClick(option)}
              >
                <Text view="p-16" color={
                  value.includes(option) ? 'accent' : 'primary'
                }>
                  {option.value}
                </Text>
              </div>
            ))
          ) : (
            <div className="multi-dropdown__option multi-dropdown__option--empty">
              <Text view="p-16">
                Нет доступных вариантов
              </Text>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiDropdown;
