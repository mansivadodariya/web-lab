import Link from 'next/link';
import { ButtonLink } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';
import Accordion from './accordion';

const questions = [
    ['What is FIFO Markets?', <>FIFO Markets is a multi-asset trading provider. You can explore <Link href="#markets">available markets</Link> and trade through MetaTrader 5.</>],
    ['Which account should I choose?', <>Compare spreads, commissions and account requirements on the <Link href="/account-type">account types page</Link> before choosing an account.</>],
    ['Does FIFO Markets have an Introducing Broker program?', <>Yes. Visit the <Link href="/introducing-broker">Introducing Broker page</Link> for details about the program and how to apply.</>],
    ['Where can I find information about deposits and withdrawals?', <>Sign in to the client portal to review available payment options. If you have a question about a specific transaction, <Link href="/contact">contact the support team</Link>.</>],
    ['Can I trade on my phone?', <>Yes. MetaTrader 5 is available for iOS and Android. Choose your device in the <Link href="#terminals">download section</Link>.</>],
    ['How does FIFO Markets handle my personal information?', <>See the <Link href="/privacy-policy">privacy policy</Link> for information about how FIFO Markets collects, uses and protects personal information.</>],
    ['Where can I review the risks of trading?', <>Read the <Link href="/risk-disclosure">risk disclosure</Link> before opening an account or placing a trade.</>],
    ['How can I contact FIFO Markets?', <>Use the <Link href="/contact">contact page</Link> to find the support team’s contact details.</>],
];

export default function Faq() {
    return (
        <section className={`${styles.section} ${styles.tint}`} id="faq" aria-labelledby="faq-title">
            <div className={`${styles.wrap} ${styles.faqGrid}`}>
                <Reveal>
                    <p className={styles.eyebrow}>SUPPORT</p>
                    <h2 id="faq-title">Frequently asked questions.</h2>
                    <p className={styles.lede}>Need help with your account or platform setup?</p>
                    <ButtonLink href="/contact">Contact support</ButtonLink>
                </Reveal>
                <Reveal delay={0.08}>
                    <Accordion questions={questions} />
                </Reveal>
            </div>
        </section>
    );
}
