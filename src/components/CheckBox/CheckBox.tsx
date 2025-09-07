import React from 'react';
import './CheckBox.css';
import CheckIcon from '../icons/CheckIcon';
import classNames from 'classnames';

export type CheckBoxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onChange'
> & {
  /** Вызывается при клике на чекбокс */
  onChange: (checked: boolean) => void;
};

const CheckBox: React.FC<CheckBoxProps> = ({onChange, checked, disabled, className, ...rest}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  }
  return (
    <label className={classNames('checkbox-container', className)}>
      <input
        className='checkbox'
        type='checkbox'
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        {...rest}
      />
      <div 
        className={classNames('checkbox-icon', {
          'checkbox-icon--checked': checked,
          'checkbox-icon--disabled': disabled,
        })}
      >
        {checked && <CheckIcon 
          width={40} 
          height={40}
        />}
      </div>
    </label>
  );
};

export default CheckBox;
