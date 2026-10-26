'use client';

import React from 'react';
import { motion } from 'framer-motion';
import VisionSection from '../company/visionSection';
import styles from './privacyPolicy.module.scss';

export default function PrivacyPolicy() {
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
                        <h1>Privacy policy</h1>
                        <p className={styles.lastUpdated}>Last Updated: October 2025</p>
                    </motion.div>

                    {/* Notice Box */}
                    <motion.div
                        className={styles.noticeBox}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <p>This Privacy Policy explains how FIFO Markets collects, uses, stores, discloses and protects personal information when you visit our website, register for an account, access our client portal, use our mobile application, open a trading account or communicate with our customer support team.</p>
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
                            <h3>1. Introduction</h3><p>FIFO Markets (“FIFO Markets”, “we”, “us” or “our”) is committed to protecting the privacy, confidentiality and security of the personal information of our clients, prospective clients, website visitors and users of our digital services.</p><p>This Privacy Policy explains how we collect, use, store, disclose and protect personal information when you visit our website, register for an account, access our client portal, use our mobile application, open a trading account or communicate with our customer support team.</p><p>By using our services, you acknowledge that you have read this Privacy Policy. Where applicable law requires consent, we will obtain it separately or through an appropriate consent mechanism.</p>
                        </motion.div>

                        <motion.div
                            key={1}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>2. Company Information</h3><p>Company Name: FIFO Markets Financial Ltd</p><p>Brand Name: FIFO Markets</p><p>Client Portal: <a href="https://portal.yumeprime.com/signup?wallet_id=YPF0051" target="_blank" rel="noopener noreferrer">https://portal.yumeprime.com/signup?wallet_id=YPF0051</a></p><p>Privacy Contact: <a href="mailto:support@fifomarkets.com">support@fifomarkets.com</a></p><p>Registered office, company registration details, regulatory information and the applicable data protection contact details should be inserted before publication.</p>
                        </motion.div>

                        <motion.div
                            key={2}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>3. Scope of This Policy</h3><p>This Privacy Policy applies to information collected through:</p><p className={styles.bulletItem}>• The FIFO Markets website and client portal.</p><p className={styles.bulletItem}>• FIFO Markets mobile applications.</p><p className={styles.bulletItem}>• Trading account registration and account management.</p><p className={styles.bulletItem}>• Know Your Customer (KYC) and verification procedures.</p><p className={styles.bulletItem}>• Deposits, withdrawals and payment processing.</p><p className={styles.bulletItem}>• Customer support, email, telephone and other communications.</p><p className={styles.bulletItem}>• Introducing Broker (IB), partnership and referral programmes.</p><p className={styles.bulletItem}>• Marketing communications and website analytics.</p><p>This Policy should be read together with our Client Agreement, AML/KYC Policy, Deposit and Withdrawal Policy, Cookie Policy and other applicable legal documents.</p>
                        </motion.div>

                        <motion.div
                            key={3}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>4. Personal Information We Collect</h3><p>Depending on the services you use, we may collect the following categories of information.</p><h4>4.1 Identification Information</h4><p className={styles.bulletItem}>• Full legal name.</p><p className={styles.bulletItem}>• Date of birth.</p><p className={styles.bulletItem}>• Nationality and country of residence.</p><p className={styles.bulletItem}>• Residential address.</p><p className={styles.bulletItem}>• Email address and telephone number.</p><p className={styles.bulletItem}>• Government-issued identification documents.</p><p className={styles.bulletItem}>• Passport, Emirates ID or other applicable identification details.</p><p className={styles.bulletItem}>• Proof of residential address.</p><p className={styles.bulletItem}>• Photographs, selfies or verification images where required.</p><h4>4.2 Account and Trading Information</h4><p className={styles.bulletItem}>• Client account number and login details.</p><p className={styles.bulletItem}>• Trading platform account identifiers.</p><p className={styles.bulletItem}>• Account type, leverage and trading preferences.</p><p className={styles.bulletItem}>• Order history, open positions and transaction records.</p><p className={styles.bulletItem}>• Deposits, withdrawals, balances and account statements.</p><p className={styles.bulletItem}>• Margin, equity and other trading-related information.</p><p className={styles.bulletItem}>• Account access records and relevant system logs.</p><h4>4.3 Financial and Payment Information</h4><p>We may collect information necessary to process and verify payments, including:</p><p className={styles.bulletItem}>• Bank account holder name and bank details.</p><p className={styles.bulletItem}>• Payment method and transaction reference.</p><p className={styles.bulletItem}>• Deposit and withdrawal amounts.</p><p className={styles.bulletItem}>• Payment provider transaction identifiers.</p><p className={styles.bulletItem}>• Cryptocurrency wallet addresses and relevant blockchain transaction details.</p><p className={styles.bulletItem}>• Source-of-funds and source-of-wealth information where required.</p><p className={styles.bulletItem}>• Information needed to investigate suspicious or disputed transactions.</p><p>Where payment services are provided by third parties, those providers may independently collect and process payment information under their own privacy policies.</p><p>FIFO Markets does not intend to collect or store clients' complete payment card security codes or unnecessary payment credentials.</p><h4>4.4 KYC, AML and Compliance Information</h4><p>To meet applicable legal, regulatory and internal compliance requirements, we may collect:</p><p className={styles.bulletItem}>• Identity verification results.</p><p className={styles.bulletItem}>• Sanctions and politically exposed person (PEP) screening results.</p><p className={styles.bulletItem}>• Adverse media screening results.</p><p className={styles.bulletItem}>• Source-of-funds and source-of-wealth documents.</p><p className={styles.bulletItem}>• Information relating to suspicious transactions.</p><p className={styles.bulletItem}>• Relevant compliance correspondence and investigation records.</p><p className={styles.bulletItem}>• Additional documentation required to establish eligibility for our services.</p><h4>4.5 Technical and Device Information</h4><p>When you use our website, portal or application, we may collect:</p><p className={styles.bulletItem}>• IP address.</p><p className={styles.bulletItem}>• Device type and operating system.</p><p className={styles.bulletItem}>• Browser and application version.</p><p className={styles.bulletItem}>• Login timestamps and session information.</p><p className={styles.bulletItem}>• Approximate location derived from technical information.</p><p className={styles.bulletItem}>• Website pages viewed and interactions.</p><p className={styles.bulletItem}>• Error reports, diagnostic information and security logs.</p><p>We use this information for service operation, troubleshooting, security and fraud prevention.</p><h4>4.6 Communications and Marketing Information</h4><p>We may retain records of emails, support tickets, telephone communications, complaints and other correspondence.</p><p>Where permitted by law, we may also collect your communication preferences, marketing consent and interactions with our promotional materials.</p>
                        </motion.div>

                        <motion.div
                            key={4}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>5. How We Collect Personal Information</h3><p>We may collect information:</p><p className={styles.bulletItem}>• Directly from you when you register, submit documents or contact us.</p><p className={styles.bulletItem}>• Through our client portal, website or mobile application.</p><p className={styles.bulletItem}>• From trading platforms and technology providers supporting your account.</p><p className={styles.bulletItem}>• From payment service providers and financial institutions involved in transactions.</p><p className={styles.bulletItem}>• From identity verification, sanctions screening and fraud prevention providers.</p><p className={styles.bulletItem}>• From publicly available sources where permitted by law.</p><p className={styles.bulletItem}>• From introducing brokers, authorised representatives or other parties where lawful and appropriate.</p><p className={styles.bulletItem}>• Through cookies and similar technologies, subject to applicable requirements.</p><p>Where information is obtained from a third party, we will handle it in accordance with applicable privacy and data protection laws.</p>
                        </motion.div>

                        <motion.div
                            key={5}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>6. Purposes for Processing Personal Information</h3><p>FIFO Markets may process personal information for the following purposes:</p><h4>6.1 Account Registration and Administration</h4><p className={styles.bulletItem}>• Create and maintain client accounts.</p><p className={styles.bulletItem}>• Verify identity and contact details.</p><p className={styles.bulletItem}>• Assess account eligibility.</p><p className={styles.bulletItem}>• Provide access to the client portal and trading services.</p><p className={styles.bulletItem}>• Manage account settings and client requests.</p><h4>6.2 Trading Services</h4><p className={styles.bulletItem}>• Facilitate access to trading platforms.</p><p className={styles.bulletItem}>• Maintain trading and transaction records.</p><p className={styles.bulletItem}>• Provide account statements and trading reports.</p><p className={styles.bulletItem}>• Investigate trading disputes and technical issues.</p><p className={styles.bulletItem}>• Communicate information relating to account activity.</p><h4>6.3 Deposits and Withdrawals</h4><p className={styles.bulletItem}>• Verify payment ownership and transaction details.</p><p className={styles.bulletItem}>• Process eligible deposits and withdrawal requests.</p><p className={styles.bulletItem}>• Reconcile payments and account balances.</p><p className={styles.bulletItem}>• Investigate failed, delayed or disputed transactions.</p><p className={styles.bulletItem}>• Detect and prevent payment fraud.</p><h4>6.4 Legal and Regulatory Compliance</h4><p className={styles.bulletItem}>• Perform KYC and AML checks.</p><p className={styles.bulletItem}>• Conduct sanctions screening.</p><p className={styles.bulletItem}>• Meet applicable reporting and recordkeeping obligations.</p><p className={styles.bulletItem}>• Respond to lawful requests from competent authorities.</p><p className={styles.bulletItem}>• Prevent money laundering, terrorist financing, fraud and other unlawful activities.</p><h4>6.5 Security and Fraud Prevention</h4><p className={styles.bulletItem}>• Protect accounts from unauthorised access.</p><p className={styles.bulletItem}>• Monitor unusual login and transaction activity.</p><p className={styles.bulletItem}>• Investigate suspected misuse of our systems.</p><p className={styles.bulletItem}>• Maintain the integrity and availability of our services.</p><h4>6.6 Customer Support and Service Improvement</h4><p className={styles.bulletItem}>• Respond to enquiries and complaints.</p><p className={styles.bulletItem}>• Resolve technical and account-related issues.</p><p className={styles.bulletItem}>• Improve the reliability and usability of our services.</p><p className={styles.bulletItem}>• Maintain internal quality and operational records.</p><h4>6.7 Marketing and Business Communications</h4><p>Where permitted by law and subject to applicable consent requirements, we may send service announcements, product updates, educational materials and promotional communications.</p><p>You may opt out of promotional communications at any time. Essential account, security, transaction and compliance messages may continue to be sent when necessary.</p>
                        </motion.div>

                        <motion.div
                            key={6}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>7. Legal Basis for Processing</h3><p>Depending on the applicable jurisdiction and circumstances, we may process personal information on one or more of the following grounds:</p><p className={styles.bulletItem}>• Contract: Processing necessary to establish or perform our agreement with you.</p><p className={styles.bulletItem}>• Legal obligation: Processing required to comply with applicable laws and regulations.</p><p className={styles.bulletItem}>• Consent: Processing based on your valid consent where required.</p><p className={styles.bulletItem}>• Legitimate interests: Processing necessary for appropriate business interests, provided those interests do not override your applicable rights.</p><p className={styles.bulletItem}>• Legal claims and public interest: Processing necessary for establishing, exercising or defending legal claims, or for another lawful purpose recognised by applicable legislation.</p><p>Where processing is based on consent, you may withdraw that consent, subject to legal limitations and the consequences of withdrawal.</p>
                        </motion.div>

                        <motion.div
                            key={7}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>8. Sharing of Personal Information</h3><p>We do not sell personal information to third parties as a commercial data-broker activity.</p><p>We may share relevant information with the following categories of recipients when necessary and lawful:</p><h4>8.1 Technology and Trading Providers</h4><p>Trading platform providers, CRM providers, bridge providers, hosting companies, cybersecurity providers and technical support teams may process information necessary to operate our services.</p><h4>8.2 Banks and Payment Providers</h4><p>Banks, payment processors, cryptocurrency payment providers and other authorised payment service providers may receive transaction and verification information required to process payments and prevent fraud.</p><h4>8.3 Identity Verification and Compliance Providers</h4><p>KYC, AML, sanctions screening and fraud prevention providers may receive information necessary to perform verification and compliance checks.</p><h4>8.4 Professional Advisers</h4><p>Lawyers, auditors, accountants, insurers and other professional advisers may access relevant information where required for legitimate professional services.</p><h4>8.5 Regulators and Government Authorities</h4><p>We may disclose information to competent regulators, law enforcement agencies, courts or government authorities where legally required or otherwise permitted.</p><h4>8.6 Business Transfers</h4><p>If FIFO Markets undergoes a merger, restructuring, acquisition or sale of relevant business assets, information may be transferred as part of that transaction, subject to applicable legal requirements and appropriate safeguards.</p><h4>8.7 Introducing Brokers and Partners</h4><p>Relevant information may be shared with an introducing broker or authorised partner only where necessary for the relevant service, supported by a lawful basis and consistent with applicable confidentiality and data protection requirements.</p><p>We require service providers handling personal information on our behalf to follow appropriate confidentiality and security obligations.</p>
                        </motion.div>

                        <motion.div
                            key={8}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>9. International Transfers of Personal Information</h3><p>FIFO Markets may use technology providers, trading infrastructure, compliance services and payment providers located in different countries.</p><p>Consequently, personal information may be transferred to or accessed from jurisdictions outside the country in which you reside.</p><p>Where applicable law requires safeguards for international transfers, we will implement the appropriate measures, which may include an adequacy mechanism, contractual safeguards, consent where legally valid, or another permitted transfer mechanism.</p><p>We will take reasonable steps to ensure that personal information receives an appropriate level of protection when transferred internationally.</p>
                        </motion.div>

                        <motion.div
                            key={9}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>10. Data Security</h3><p>FIFO Markets seeks to protect personal information against unauthorised access, disclosure, alteration, loss, misuse and destruction.</p><p>Depending on the system and information involved, safeguards may include:</p><p className={styles.bulletItem}>• Access controls and role-based permissions.</p><p className={styles.bulletItem}>• Authentication and account security measures.</p><p className={styles.bulletItem}>• Encryption in transit and, where appropriate, at rest.</p><p className={styles.bulletItem}>• Secure storage and transmission of verification documents.</p><p className={styles.bulletItem}>• System monitoring and security logging.</p><p className={styles.bulletItem}>• Backups and recovery procedures.</p><p className={styles.bulletItem}>• Confidentiality obligations for authorised personnel.</p><p className={styles.bulletItem}>• Security reviews and incident response procedures.</p><p>No website, application, network or electronic storage system can be guaranteed to be completely secure. We therefore cannot promise absolute security, but we will take reasonable measures appropriate to the risks and applicable legal requirements.</p><p>Clients are responsible for protecting their login credentials and promptly notifying us of suspected unauthorised account access.</p>
                        </motion.div>

                        <motion.div
                            key={10}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>11. Data Retention</h3><p>We retain personal information only for as long as reasonably necessary for the purposes described in this Policy, including account administration, legal compliance, dispute resolution, fraud prevention and the establishment or defence of legal claims.</p><p>Retention periods may depend on:</p><p className={styles.bulletItem}>• Whether your account remains active.</p><p className={styles.bulletItem}>• Applicable AML, KYC and financial recordkeeping requirements.</p><p className={styles.bulletItem}>• Regulatory obligations applicable to the relevant legal entity.</p><p className={styles.bulletItem}>• Pending complaints, investigations or legal proceedings.</p><p className={styles.bulletItem}>• Security, audit and transaction-record requirements.</p><p>When personal information is no longer required, we will take appropriate steps to delete, anonymise or securely dispose of it, subject to applicable law and legitimate retention requirements.</p><p>Closing your account does not necessarily require immediate deletion of all information.</p>
                        </motion.div>

                        <motion.div
                            key={11}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>12. Cookies and Similar Technologies</h3><p>Our website and digital services may use cookies, pixels, local storage or similar technologies to:</p><p className={styles.bulletItem}>• Keep sessions active.</p><p className={styles.bulletItem}>• Remember relevant preferences.</p><p className={styles.bulletItem}>• Improve website performance.</p><p className={styles.bulletItem}>• Understand website usage.</p><p className={styles.bulletItem}>• Support security and fraud prevention.</p><p className={styles.bulletItem}>• Measure marketing effectiveness where permitted.</p><p>Where required, we will obtain consent before using non-essential cookies or similar technologies.</p><p>You may manage cookie preferences through the available website controls or your browser settings. Disabling certain cookies may affect the functionality of some services.</p><p>A separate Cookie Policy may provide further details about the technologies used.</p>
                        </motion.div>

                        <motion.div
                            key={12}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>13. Your Privacy Rights</h3><p>Subject to applicable law, you may have the right to:</p><p className={styles.bulletItem}>• Request confirmation of whether we process your personal information.</p><p className={styles.bulletItem}>• Request access to your personal information.</p><p className={styles.bulletItem}>• Request correction of inaccurate or incomplete information.</p><p className={styles.bulletItem}>• Request deletion of information where legally applicable.</p><p className={styles.bulletItem}>• Request restriction of, or object to, certain processing activities.</p><p className={styles.bulletItem}>• Withdraw consent where processing relies on consent.</p><p className={styles.bulletItem}>• Request a copy of certain information in a portable format where applicable.</p><p className={styles.bulletItem}>• Opt out of direct marketing.</p><p className={styles.bulletItem}>• Lodge a complaint with the relevant data protection authority.</p><p className={styles.bulletItem}>• Request information about certain disclosures or international transfers, where required by law.</p><p>These rights are not absolute. We may need to retain or continue processing certain information to meet legal, regulatory, security or recordkeeping obligations.</p><p>To exercise your rights, contact <a href="mailto:support@fifomarkets.com">support@fifomarkets.com</a>. We may request reasonable information to verify your identity before responding.</p>
                        </motion.div>

                        <motion.div
                            key={13}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>14. Automated Processing and Risk Assessment</h3><p>We may use automated systems and analytical tools to support identity verification, fraud detection, transaction monitoring, account security and compliance screening.</p><p>Where required by applicable law, we will provide relevant information about significant automated decisions and applicable rights to request review or challenge a decision.</p><p>Trading risk controls and automated security checks may affect account access or transaction processing where necessary. Any such action remains subject to applicable legal requirements and our contractual terms.</p>
                        </motion.div>

                        <motion.div
                            key={14}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>15. Children's Privacy</h3><p>FIFO Markets's services are intended for adults who meet the applicable legal age and eligibility requirements for opening a trading account.</p><p>We do not knowingly seek to collect personal information from children for the purpose of providing trading services. If we discover that an account has been opened using information belonging to an ineligible minor, we may restrict the account and take appropriate steps in accordance with applicable law.</p>
                        </motion.div>

                        <motion.div
                            key={15}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>16. Third-Party Websites and Services</h3><p>Our website, client portal or application may contain links to third-party websites or services.</p><p>These third parties may operate under their own privacy policies, terms and security practices. FIFO Markets is not responsible for the independent privacy practices of third-party services that we do not control.</p><p>Clients should review the relevant third-party privacy notice before providing personal information directly to that provider.</p>
                        </motion.div>

                        <motion.div
                            key={16}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>17. Marketing Preferences</h3><p>You may opt out of promotional emails or other marketing communications by using the unsubscribe mechanism provided or by contacting us.</p><p>Opting out of marketing does not prevent us from sending essential communications relating to account security, KYC verification, deposits, withdrawals, trading activity, legal notices or other necessary service matters.</p><p>We will process marketing preferences in accordance with applicable law.</p>
                        </motion.div>

                        <motion.div
                            key={17}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>18. Personal Data Breaches</h3><p>If a personal data incident occurs, FIFO Markets will assess the nature and potential impact of the incident and take appropriate steps to contain, investigate and remediate it.</p><p>Where required by applicable law, we will notify the relevant supervisory authority and affected individuals within the prescribed timeframes.</p>
                        </motion.div>

                        <motion.div
                            key={18}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>19. Changes to This Privacy Policy</h3><p>We may update this Privacy Policy from time to time to reflect changes in our services, technology, legal obligations or data processing practices.</p><p>The revised version will be published on our website or relevant digital platform with an updated revision date.</p><p>Where required by law, we will notify affected individuals of material changes or obtain any additional consent that may be necessary.</p>
                        </motion.div>

                        <motion.div
                            key={19}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>20. Contact Us</h3><p>If you have questions, concerns or requests relating to this Privacy Policy or the processing of your personal information, please contact us:</p><p>Company: FIFO Markets Financial Ltd</p><p>Email: <a href="mailto:support@fifomarkets.com">support@fifomarkets.com</a></p><p>Client Portal: <a href="https://portal.yumeprime.com/signup?wallet_id=YPF0051" target="_blank" rel="noopener noreferrer">https://portal.yumeprime.com/signup?wallet_id=YPF0051</a></p><p>Please include sufficient details to help us identify your request. Do not send passwords, private keys, wallet recovery phrases or unnecessary sensitive financial information by ordinary email.</p>
                        </motion.div>

                        <motion.div
                            key={20}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>21. Applicable Law</h3><p>This Privacy Policy is intended to operate in accordance with the data protection laws applicable to the relevant FIFO Markets legal entity and the services it provides.</p><p>Where applicable, this may include the UAE Personal Data Protection Law, Federal Decree-Law No. 45 of 2021, and other relevant data protection legislation. Different rules may apply to entities established in certain financial free zones or to clients protected by other jurisdictions' laws.</p><p>Nothing in this Policy limits any mandatory privacy rights that cannot lawfully be excluded.</p><p>End of Privacy Policy</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Call to Action Section */}
            <VisionSection />
        </main>
    );
}
