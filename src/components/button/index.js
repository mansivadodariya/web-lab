import React from 'react'
import styles from './button.module.scss';
import classNames from 'classnames';
export default function Button({ text, white, dark, blue, onClick, className, type = "button" }) {
    return (
        <div className={classNames(
            styles.button, 
            white ? styles.white : "", 
            dark ? styles.dark : "",
            blue ? styles.blue : "",
            className
        )}>
            <button type={type} aria-label={text} onClick={onClick}>
                {text}
            </button>
        </div>
    )
}
