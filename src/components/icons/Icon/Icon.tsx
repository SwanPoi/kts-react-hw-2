import * as React from 'react';
import './Icon.css';

export type IconProps = React.SVGAttributes<SVGElement> & {
    className?: string;
    color?: 'primary' | 'secondary' | 'accent';
    'data-testid'?: string;
};

const Icon: React.FC<React.PropsWithChildren<IconProps>> = () => null

export default Icon;
