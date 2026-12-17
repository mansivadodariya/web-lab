import { ButtonLink, SectionHeading, portalUrl } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';

const steps = [
    { title: 'Choose an account', description: 'Compare account types and pick the trading conditions that suit you.' },
    { title: 'Set up your profile', description: 'Open the client portal, complete the required steps and review your funding options.' },
    { title: 'Connect to MetaTrader 5', description: 'Install MT5, select the FIFO Markets server and sign in with your trading credentials.' },
];

export default function StepsToAutomated() {
    return (
        <section className={`${styles.section} ${styles.tint}`} id="getting-started" aria-labelledby="steps-title">
            <div className={styles.wrap}>
                <SectionHeading id="steps-title" label="GETTING STARTED" title="From account to platform." />
                <ol className={styles.steps}>
                    {steps.map(({ title, description }, index) => (
                        <Reveal as="li" key={title} delay={index * 0.07}>
                            <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </Reveal>
                    ))}
                </ol>
                <div className={styles.actions}>
                    <ButtonLink href="/account-type">Compare accounts</ButtonLink>
                    <ButtonLink href={portalUrl} variant="secondary" external>Open client portal</ButtonLink>
                </div>
            </div>
        </section>
    );
}
