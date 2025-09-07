import React from 'react';
import './Card.css';
import classNames from 'classnames';
import Text from '../Text';

export type CardProps = {
    /** Дополнительный classname */
    className?: string,
    /** URL изображения */
    image: string;
    /** Слот над заголовком */
    captionSlot?: React.ReactNode;
    /** Заголовок карточки */
    title: React.ReactNode;
    /** Описание карточки */
    subtitle: React.ReactNode;
    /** Содержимое карточки (футер/боковая часть), может быть пустым */
    contentSlot?: React.ReactNode;
    /** Клик на карточку */
    onClick?: React.MouseEventHandler;
    /** Слот для действия */
    actionSlot?: React.ReactNode;
};

const Card: React.FC<CardProps> = ({
    className, 
    image, 
    captionSlot, 
    title, 
    subtitle, 
    contentSlot,
    onClick,
    actionSlot, 
}) => {

    return (
        <div
            className={classNames('card', className)}
            onClick={onClick}
        >
            <div className='card-image-wrapper'>
                <img 
                    className='card-image'
                    src={image}
                    alt=''
                />
            </div>
            <div className='card-content-wrapper'>
                <div className='card-text'>
                    {
                        captionSlot && 
                        <Text view='p-14' color='secondary' weight='medium'>
                            {captionSlot}
                        </Text>
                    }
                    <Text
                        view='p-20'
                        weight='medium'
                        color='primary'
                        maxLines={2}
                    >
                        {title}
                    </Text>
                    <Text
                        view='p-16'
                        color='secondary'
                        maxLines={3}
                    >
                        {subtitle}
                    </Text>
                </div>
                <div className={classNames(
                    'card-content-slot',
                    {
                        'card-content-right': !contentSlot && actionSlot,
                        'card-content-left': contentSlot && !actionSlot,
                    }
                )}>
                    <p className='card-content-slot-text'>
                        {contentSlot}
                    </p>
                    {actionSlot}
                </div>
            </div>
        </div>
    );
};

export default Card;
