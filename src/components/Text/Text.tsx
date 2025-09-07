import * as React from 'react';
import './Text.css';

export type TextProps = {
    /** Дополнительный класс */
    className?: string;
    /** Стиль отображения */
    view?: 'title' | 'button' | 'p-20' | 'p-18' | 'p-16' | 'p-14';
    /** Html-тег */
    tag?:  'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'p' | 'span';
    /** Начертание шрифта */
    weight?: 'normal' | 'medium' | 'bold';
    /** Контент */
    children: React.ReactNode;
    /** Цвет */
    color?: 'primary' | 'secondary' | 'accent';
    /** Максимальное кол-во строк */
    maxLines?: number;
};

const Text: React.FC<TextProps> = (props) => {
    const Tag = props.tag ?? 'p';
    const fullClassName = `${props.className ?? ''} ${props.view ?? 'p-16'} ${props.weight ?? 'normal'} ${props.color ?? ''} truncate`

    return (
        <Tag 
            className={fullClassName}
            style={{
                WebkitLineClamp: props.maxLines ?? undefined,
                WebkitBoxOrient: 'vertical',
            }}
        >
            { props.children }
        </Tag>
    );
}

export default Text;
