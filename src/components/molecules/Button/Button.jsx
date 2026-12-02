import './Button.css'
import classNames from 'classnames';
import Icon from '../../Icon/Icon';

export default function Button({id,value,classes,title,onClick,icon,onlyIcon,iconSize,disabled,children}) {

    return (
        <button id={id} onClick={onClick}
            className={classNames('flex', onlyIcon? 'button-onlyIcon': null, classes)} value={value} disabled={disabled}
            title={title}>
            { icon ? <Icon name={icon} color="" size={iconSize??24} /> : null }
            {onlyIcon ? null : children}
        </button>
    );
}