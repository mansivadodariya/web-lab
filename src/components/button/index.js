import Link from 'next/link';
import styles from './button.module.scss';
import classNames from 'classnames';

export default function Button({
    text, children, white, dark, blue, href, external, unstyled, className, type = 'button', ...props
}) {
    const content = children ?? text;
    const controlClass = unstyled ? className : undefined;
    const control = href ? (
        external ? (
            <a className={controlClass} href={href} target="_blank" rel="noopener noreferrer" {...props}>
                {content}
            </a>
        ) : (
            <Link className={controlClass} href={href} {...props}>{content}</Link>
        )
    ) : (
        <button className={controlClass} type={type} aria-label={text} {...props}>{content}</button>
    );

    if (unstyled) return control;

    return (
        <div className={classNames(
            styles.button,
            white && styles.white,
            dark && styles.dark,
            blue && styles.blue,
            className
        )}>
            {control}
        </div>
    );
}
