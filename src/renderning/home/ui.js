import Button from '@/components/button';
import Reveal from './reveal';
import styles from './home.module.scss';

export const portalUrl = 'https://client.fifomarkets.com/login';

export function Arrow({ diagonal = false }) {
    return <span className={styles.arrow} aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

export function ButtonLink({ href, children, variant = 'primary', external = false }) {
    return (
        <Button href={href} className={styles[variant]} external={external} unstyled>
            {children}<Arrow diagonal={external} />
        </Button>
    );
}

export function SectionHeading({ id, label, title, children }) {
    return (
        <Reveal className={styles.sectionHeading}>
            <div>
                <p className={styles.eyebrow}>{label}</p>
                <h2 id={id}>{title}</h2>
            </div>
            {children && <p className={styles.lede}>{children}</p>}
        </Reveal>
    );
}
