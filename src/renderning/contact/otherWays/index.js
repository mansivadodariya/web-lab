'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './otherWays.module.scss';

const CONTACT_METHODS = [
    {
        title: 'Support',
        linkText: 'support@fifomarkets.com',
        href: 'mailto:support@fifomarkets.com',
        isLink: true,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                    d="M42.5 27.0111C42.5 26.1471 42.5 25.7151 42.6301 25.3299C43.0081 24.2111 44.0045 23.7769 45.0027 23.3222C46.125 22.811 46.6861 22.5555 47.2421 22.5105C47.8732 22.4595 48.5056 22.5954 49.045 22.8982C49.7602 23.2996 50.2591 24.0623 50.7697 24.6825C53.1281 27.5471 54.3073 28.9794 54.7388 30.5589C55.0871 31.8335 55.0871 33.1665 54.7388 34.4411C54.1095 36.7448 52.1212 38.6759 50.6495 40.4635C49.8966 41.3779 49.5202 41.8351 49.045 42.1018C48.5056 42.4046 47.8732 42.5405 47.2421 42.4895C46.6861 42.4445 46.125 42.189 45.0027 41.6778C44.0045 41.2231 43.0081 40.7889 42.6301 39.6701C42.5 39.2849 42.5 38.8529 42.5 37.9889L42.5 27.0111Z"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                />
                <path
                    d="M17.5 27.0115C17.5 25.9234 17.4694 24.9455 16.5898 24.1805C16.2698 23.9022 15.8456 23.709 14.9973 23.3226C13.875 22.8115 13.3139 22.5559 12.7579 22.5109C11.0898 22.376 10.1923 23.5145 9.23031 24.6829C6.87187 27.5475 5.69265 28.9798 5.26116 30.5593C4.91295 31.8339 4.91295 33.1669 5.26116 34.4415C5.89051 36.7452 7.8788 38.6763 9.35053 40.4639C10.2782 41.5907 11.1644 42.6188 12.7579 42.4899C13.3139 42.4449 13.875 42.1894 14.9973 41.6782C15.8456 41.2918 16.2698 41.0986 16.5898 40.8203C17.4694 40.0553 17.5 39.0774 17.5 37.9893L17.5 27.0115Z"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                />
                <path
                    opacity="0.15"
                    d="M12.5 22.5C12.5 14.2157 20.335 7.5 30 7.5C39.665 7.5 47.5 14.2157 47.5 22.5"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="square"
                    strokeLinejoin="round"
                />
                <path
                    opacity="0.15"
                    d="M47.5 42.5V44.5C47.5 48.9183 43.0228 52.5 37.5 52.5H32.5"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
    {
        title: 'Partnerships / IB',
        linkText: 'support@fifomarkets.com',
        href: 'mailto:support@fifomarkets.com',
        isLink: true,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                    opacity="0.15"
                    d="M54.064 21.25C55.7007 15.584 55.2412 10.6654 52.2879 7.7121C46.04 1.46416 30.9964 6.37783 18.6871 18.6871C17.3721 20.0021 16.1416 21.3482 15 22.7115M45 37.2885C43.8584 38.6518 42.6279 39.9979 41.3129 41.3129C29.0036 53.6222 13.96 58.5358 7.7121 52.2879C4.5436 49.1194 4.24562 43.6888 6.32699 37.5"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M31.875 22.5L27.0109 28.251C26.4171 29.0209 26.1202 29.4058 26.3041 29.7029C26.4881 30 27.0233 30 28.0937 30H31.9063C32.9767 30 33.5119 30 33.6959 30.2971C33.8798 30.5942 33.5829 30.9791 32.9891 31.749L28.0937 37.5"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    opacity="0.15"
                    d="M23.75 45.8498C22.0318 44.4761 20.3349 42.9608 18.6871 41.3129C6.37783 29.0036 1.46415 13.96 7.7121 7.7121C10.8806 4.5436 16.3112 4.24562 22.5 6.32699M36.25 53.2242C42.9532 55.7814 48.9077 55.6681 52.2879 52.2879C58.5358 46.04 53.6222 30.9964 41.3129 18.6871C39.6651 17.0392 37.9682 15.5239 36.25 14.1502"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
    {
        title: 'WhatsApp',
        linkText: '+447735831152',
        href: 'https://wa.me/447735831152',
        target: '_blank',
        isLink: true,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                    opacity="0.15"
                    d="M42 12C46.5 14.8 50 19.5 51.5 25M47 7C53 10.5 57.5 17 58.5 24.5"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                />
                <path
                    d="M30 7C17.85 7 8 16.85 8 29c0 4.2 1.18 8.13 3.23 11.48L7.5 52.5l12.35-3.63C22.98 50.45 26.38 51 30 51c12.15 0 22-9.85 22-22S42.15 7 30 7z"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M41.2 35.8c-.6-.3-3.5-1.7-4-1.9-.5-.2-.9-.3-1.3.3-.4.6-1.5 1.9-1.9 2.3-.4.4-.7.4-1.3.1-.6-.3-2.5-.9-4.8-3-1.8-1.6-3-3.5-3.3-4.1-.3-.6 0-.9.3-1.2.3-.3.6-.7.9-1 .3-.4.4-.6.6-1 .2-.4.1-.7 0-1-.1-.3-1.3-3.2-1.8-4.4-.5-1.2-1-1-1.3-1h-1.1c-.4 0-1 .1-1.6.7-.5.6-2.1 2-2.1 5 0 2.9 2.1 5.8 2.4 6.2.3.4 4.2 6.4 10.2 9 .7.3 2.5 1 3.4 1.3 1.4.5 2.7.4 3.8.2 1.2-.2 3.5-1.4 4-2.8.5-1.4.5-2.6.3-2.8-.2-.3-.6-.4-1.2-.7z"
                    fill="#0B1638"
                />
            </svg>
        ),
    },
    {
        title: 'Phone',
        linkText: '+447735831152',
        href: 'https://wa.me/447735831152',
        target: '_blank',
        isLink: true,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                    d="M9.44406 29.8559C7.074 25.7233 5.92962 22.3487 5.23959 18.928C4.21906 13.8689 6.55453 8.92702 10.4235 5.77368C12.0586 4.44096 13.9331 4.8963 14.9 6.631L17.083 10.5473C18.8132 13.6514 19.6784 15.2035 19.5068 16.849C19.3352 18.4945 18.1684 19.8347 15.8349 22.515L9.44406 29.8559ZM9.44406 29.8559C14.2413 38.2207 21.7696 45.7532 30.1441 50.5559M30.1441 50.5559C34.2767 52.926 37.6513 54.0704 41.072 54.7604C46.1311 55.7809 51.073 53.4455 54.2263 49.5766C55.559 47.9414 55.1037 46.0669 53.369 45.1L49.4527 42.917C46.3486 41.1868 44.7965 40.3216 43.151 40.4932C41.5055 40.6648 40.1653 41.8316 37.485 44.1651L30.1441 50.5559Z"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinejoin="round"
                />
                <path
                    opacity="0.15"
                    d="M35 17.0796C38.5581 18.5906 41.4095 21.4419 42.9205 25M36.6351 5C45.4781 7.5519 52.4478 14.5213 55 23.3641"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        title: 'Registered Office',
        linkText: 'Unit 1, La Place Creole Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia',
        isLink: false,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                    opacity="0.15"
                    d="M47.2771 45C49.5618 48.4201 50.5283 50.5075 49.7161 52.2499C49.6165 52.4636 49.4999 52.6699 49.3672 52.8669C47.9309 55 44.2187 55 36.7944 55L23.2056 55C15.7813 55 12.0691 55 10.6328 52.8669C10.5001 52.6699 10.3835 52.4636 10.2839 52.2499C9.47173 50.5075 10.4382 48.4201 12.7229 45"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M37.5 23.75C37.5 27.8921 34.1421 31.25 30 31.25C25.8579 31.25 22.5 27.8921 22.5 23.75C22.5 19.6079 25.8579 16.25 30 16.25C34.1421 16.25 37.5 19.6079 37.5 23.75Z"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                />
                <path
                    d="M30 5C40.147 5 48.75 13.5701 48.75 23.9673C48.75 34.53 40.0069 41.9425 31.9313 46.983C31.3427 47.3218 30.6772 47.5 30 47.5C29.3228 47.5 28.6573 47.3218 28.0687 46.983C20.0081 41.8933 11.25 34.5665 11.25 23.9673C11.25 13.5701 19.853 5 30 5Z"
                    stroke="#0B1638"
                    strokeWidth="1.73333"
                />
            </svg>
        ),
    },
    {
        title: 'Support Hours',
        linkText: 'Monday – Friday\n24-Hour Multi-Language Desk',
        isLink: false,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                    opacity="0.15"
                    d="M35 45C46.0457 45 55 36.0457 55 25C55 13.9543 46.0457 5 35 5C23.9543 5 15 13.9543 15 25C15 36.0457 23.9543 45 35 45Z"
                    stroke="#0B1638"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                />
                <path
                    d="M7.89142 27.5C6.06306 30.2939 5 33.6338 5 37.2221C5 47.0406 12.9594 55 22.7779 55C26.3662 55 29.7061 53.9369 32.5 52.1086"
                    stroke="#0B1638"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                />
                <path
                    d="M35.6123 15C35.6123 14.641 35.3213 14.35 34.9623 14.35C34.6033 14.35 34.3123 14.641 34.3123 15L34.9623 15L35.6123 15ZM34.3123 35C34.3123 35.359 34.6033 35.65 34.9623 35.65C35.3213 35.65 35.6123 35.359 35.6123 35H34.9623H34.3123ZM38.8735 20.6833C38.9441 21.0353 39.2866 21.2634 39.6386 21.1929C39.9906 21.1223 40.2187 20.7798 40.1482 20.4278L39.5109 20.5556L38.8735 20.6833ZM30.635 29.3058C30.5585 28.9551 30.2121 28.7328 29.8614 28.8094C29.5106 28.886 29.2884 29.2324 29.365 29.5831L30 29.4444L30.635 29.3058ZM34.9623 24.7124V24.0624C33.3398 24.0624 32.3637 23.7612 31.7991 23.311C31.2679 22.8875 30.9944 22.2436 30.9944 21.2556H30.3444H29.6944C29.6944 22.4949 30.0505 23.5794 30.9887 24.3274C31.8934 25.0488 33.2262 25.3624 34.9623 25.3624V24.7124ZM30.3444 21.2556H30.9944C30.9944 19.4671 32.6854 17.8727 34.9623 17.8727V17.2227V16.5727C32.1384 16.5727 29.6944 18.5894 29.6944 21.2556H30.3444ZM40 28.7453H39.35C39.35 29.9903 38.876 30.7945 38.1478 31.3122C37.3867 31.8534 36.2785 32.1282 34.9623 32.1282V32.7782V33.4282C36.4283 33.4282 37.839 33.1269 38.9011 32.3718C39.9962 31.5932 40.65 30.3809 40.65 28.7453H40ZM34.9623 24.7124V25.3624C36.5913 25.3624 37.6742 25.6466 38.3434 26.1631C38.975 26.6507 39.35 27.4358 39.35 28.7453H40H40.65C40.65 27.1741 40.1854 25.9428 39.1378 25.1341C38.1277 24.3543 36.6917 24.0624 34.9623 24.0624V24.7124ZM34.9623 17.2227L35.6123 17.2227L35.6123 15L34.9623 15L34.3123 15L34.3123 17.2227L34.9623 17.2227ZM34.9623 32.7782H34.3123V35H34.9623H35.6123V32.7782H34.9623ZM34.9623 17.2227V17.8727C36.9859 17.8727 38.5654 19.1454 38.8735 20.6833L39.5109 20.5556L40.1482 20.4278C39.6974 18.1784 37.4927 16.5727 34.9623 16.5727V17.2227ZM34.9623 32.7782V32.1282C32.6886 32.1282 30.9651 30.8176 30.635 29.3058L30 29.4444L29.365 29.5831C29.862 31.8594 32.2671 33.4282 34.9623 33.4282V32.7782Z"
                    fill="#0B1638"
                />
            </svg>
        ),
    },
];

export default function OtherWays() {
    return (
        <section className={styles.otherWays}>
            <div className="container-xl">
                {/* Title */}
                <div className={styles.title}>
                    <motion.h2
                        initial={{ opacity: 0, y: 35, filter: 'blur(6px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Other ways to reach us
                    </motion.h2>
                </div>

                {/* 6 Method Cards Grid */}
                <motion.div
                    className={styles.grid}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    {CONTACT_METHODS.map((item, index) => (
                        <motion.div
                            key={item.title}
                            className={styles.items}
                            tabIndex={0}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: 0.1 + index * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ y: -5, transition: { duration: 0.25 } }}
                            onClick={() => {
                                if (item.isLink && item.href) {
                                    if (item.target === '_blank' || item.href.startsWith('http')) {
                                        window.open(item.href, '_blank', 'noopener,noreferrer');
                                    } else {
                                        window.location.href = item.href;
                                    }
                                }
                            }}
                        >
                            <div className={styles.icon}>
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            {item.isLink ? (
                                <a
                                    href={item.href}
                                    target={item.target || (item.href?.startsWith('http') ? '_blank' : undefined)}
                                    rel={item.target === '_blank' || item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {item.linkText}
                                </a>
                            ) : (
                                <span>
                                    {item.linkText.split('\n').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i < item.linkText.split('\n').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </span>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
