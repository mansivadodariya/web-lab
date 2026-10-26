'use client';

import React from 'react';
import { motion } from 'framer-motion';
import VisionSection from '../company/visionSection';
import styles from './restrictedCountries.module.scss';

export default function RestrictedCountries() {
    return (
        <main>
            <div className={styles.legalPage}>
                <div className="container-sm">
                    {/* Header */}
                    <motion.div
                        className={styles.header}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1>Restricted countries</h1>
                        <p className={styles.lastUpdated}>Last Updated: October 2025</p>
                    </motion.div>

                    {/* Notice Box */}
                    <motion.div
                        className={styles.noticeBox}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <p>This list reflects jurisdictions where FIFO Markets does not currently offer services, based on regulatory, sanctions, or licensing constraints. This must be confirmed against FIFO Markets's actual license and legal counsel's guidance before publishing it is a compliance decision, not boilerplate, and directly affects which markets your marketing campaigns can target.</p>
                    </motion.div>

                    {/* Content List */}
                    <motion.div
                        className={styles.contentList}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <motion.div
                            key={0}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>Restricted Jurisdictions</h3><p>FIFO Markets Financial Ltd, operating as FIFO Markets, does not provide services to residents or citizens of [list commonly includes the United States and countries subject to comprehensive international sanctions], or to persons in any other jurisdiction where offering these services would contravene local law or regulation.</p>
                        </motion.div>

                        <motion.div
                            key={1}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>Why This List Matters</h3><p>This list must be built from FIFO Markets's actual regulatory license and target-market strategy not copied from another broker. It should be cross-checked against active marketing campaigns before launch: a country excluded here cannot simultaneously be a target market for paid acquisition (for example, the Meta Ads campaigns currently scoped toward India in the Marketing Proposal). Confirm this list with legal counsel first, then align campaign targeting to match not the other way around.</p>
                        </motion.div>

                        <motion.div
                            key={2}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>Client Responsibility</h3><p>It is the client's responsibility to determine whether they are permitted to open and hold an account with FIFO Markets under the laws of their country of residence or citizenship. Accessing the FIFO Markets website or platform from a restricted jurisdiction does not constitute an offer or solicitation to residents of that jurisdiction.</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Call to Action Section */}
            <VisionSection />
        </main>
    );
}
