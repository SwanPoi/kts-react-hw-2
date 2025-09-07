import * as React from 'react'
import { IconProps } from '../Icon';
import './ArrowDownIcon.css';

const ArrowDownIcon: React.FC<IconProps> = (props) => {
    const iconClass = `${props.className ?? ''} ${props.color ? props.color + '-icon' : ''} pi-arrow-down`;
    const width = props.width ?? 24;
    const height = props.height ?? 24;

    return (
        <svg
            className={iconClass}
            data-testid={props['data-testid']}
            width={width}
            height={height}
            {...props}
        ></svg>
    );
}

export default ArrowDownIcon;
