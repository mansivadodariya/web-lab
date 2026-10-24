'use client';

import React from 'react';
import styles from './input.module.scss';
import classNames from 'classnames';

export default function Input({
    label,
    name,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    required = false,
    className = '',
    dark = false,
}) {
    return (
        <div className={classNames(styles.input, dark ? styles.dark : '', className)}>
            {label && (
                <label htmlFor={name}>
                    {label}
                    {required && <span className={styles.req}>*</span>}
                </label>
            )}
            <input
                id={name}
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={classNames(error ? styles.inputError : '')}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
}
