import React from 'react';
import classNames from 'classnames';
import './Input.css';

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  /** Значение поля */
  value: string;
  /** Callback, вызываемый при вводе данных в поле */
  onChange: (value: string) => void;
  /** Слот для иконки справа */
  afterSlot?: React.ReactNode;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ value, onChange, afterSlot, className, placeholder, ...rest }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    }
    const propsPlaceholder = placeholder ?? '';
    const finalPlaceholder = propsPlaceholder.length > 0 ? propsPlaceholder : 'Текст';
    const isNotEmpty = (value ?? '').length > 0;

    return (
      <div className={classNames(
          'input-wrapper',
          className
        )}>
        <input
          type='text'
          value={value}
          onChange={handleChange}
          ref={ref}
          className={classNames(
            'input-field',
            {
              'not-empty-input': isNotEmpty,
            }, 
          )}
          placeholder={finalPlaceholder}
          {...rest}
        />
        {afterSlot && <div className='input-icon'>{afterSlot}</div>}
      </div>
    );
  });

export default Input;
