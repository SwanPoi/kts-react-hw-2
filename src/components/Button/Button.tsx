import React from 'react';
import classNames from 'classnames';
import Loader from '../Loader'; 
import './Button.css';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Состояние загрузки */
  loading?: boolean;
  /** Текст кнопки */
  children: React.ReactNode;
};

const Button: React.FC<ButtonProps> = ({ loading, children, className, disabled, ...rest }) => {
    const btnClass = classNames(
      'btn',
      {
        'btn-loading': loading,
      },
      {
        'btn-disabled': disabled,
      },
      className
    );

    return (
      <button
        className={btnClass}
        disabled={loading || disabled}
        {...rest}
      >
        {loading ? <Loader size='s'></Loader> : undefined}
        {children}
      </button>
    );
};

export default Button;
