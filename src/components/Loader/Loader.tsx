import React from 'react';
import "./Loader.css";

export type LoaderProps = {
    /** Размер */
    size?: 's' | 'm' | 'l';
    /** Дополнительный класс */
    className?: string;
};

const Loader: React.FC<LoaderProps> = ({size, className}) => {
    let sizeClass = 'l-size-loader';

    if (size === 'm') {
        sizeClass = 'm-size-loader';
    } else if (size === 's') {
        sizeClass = 's-size-loader';
    }

    const loaderClass = `${className ?? ''} pi-loader ${sizeClass}`;
    const loaderIconClass = `pi-loader-icon`;
    
    
    return (
        <div className={loaderClass}>
            <i className={loaderIconClass}></i>
        </div>
    );
    
};

export default Loader;
