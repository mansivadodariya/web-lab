'use client';

import React from 'react';
import { motion } from 'framer-motion';
import VisionSection from '../company/visionSection';
import styles from './clientAgreement.module.scss';

export default function ClientAgreement() {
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
                        <h1>Client agreement</h1>
                        <p className={styles.lastUpdated}>Last Updated: October 2025</p>
                    </motion.div>

                    {/* Notice Box */}
                    <motion.div
                        className={styles.noticeBox}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <p>This Client Agreement and Fund Transfer Policy establishes the procedures and controls intended to protect client funds, reduce the risk of fraud and unauthorised transactions, prevent money laundering and ensure that deposits and withdrawals are handled accurately and securely.</p>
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
                            <h3>1. PURPOSE</h3><p>FIFO Markets (“the Company”) is committed to maintaining appropriate controls over the receipt, processing, recording, transfer and withdrawal of client funds.</p><p>This Client Fund Security and Fund Transfer Policy establishes the procedures and controls intended to protect client funds, reduce the risk of fraud and unauthorised transactions, prevent money laundering and ensure that deposits and withdrawals are handled accurately and securely.</p><p>The objectives of this Policy are to:</p><p className={styles.bulletItem}>• Establish appropriate procedures for receiving and transferring client funds.</p><p className={styles.bulletItem}>• Protect client funds in accordance with applicable legal and regulatory requirements.</p><p className={styles.bulletItem}>• Verify the ownership and legitimacy of funding sources and destination accounts.</p><p className={styles.bulletItem}>• Prevent unauthorised, fraudulent or suspicious transfers.</p><p className={styles.bulletItem}>• Maintain accurate records of deposits, withdrawals, fees and account adjustments.</p><p className={styles.bulletItem}>• Establish appropriate approval, reconciliation and escalation procedures.</p><p className={styles.bulletItem}>• Provide clear information about the processing of bank transfers, supported payment methods and cryptocurrency transfers, where available.</p><p className={styles.bulletItem}>• Ensure that fund-handling arrangements are consistent with the Company’s actual legal permissions and contractual obligations.</p>
                        </motion.div>

                        <motion.div
                            key={1}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>2. SCOPE</h3><p>This Policy applies to the Company’s relevant departments and personnel involved in handling client funds, including Compliance, Finance, Operations, Customer Support and authorised management.</p><p>It covers:</p><p className={styles.bulletItem}>• Client deposits and account funding.</p><p className={styles.bulletItem}>• Bank transfers and supported local payment methods.</p><p className={styles.bulletItem}>• Payment service providers.</p><p className={styles.bulletItem}>• Cryptocurrency deposits and withdrawals, where supported.</p><p className={styles.bulletItem}>• Client withdrawal requests.</p><p className={styles.bulletItem}>• Payment ownership and beneficiary verification.</p><p className={styles.bulletItem}>• Refunds, rejected transfers and returned payments.</p><p className={styles.bulletItem}>• Transaction monitoring and fraud prevention.</p><p className={styles.bulletItem}>• Fund reconciliation and recordkeeping.</p><p className={styles.bulletItem}>• Incident reporting and investigation.</p>
                        </motion.div>

                        <motion.div
                            key={2}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>3. FUND SECURITY PRINCIPLES</h3><p>The Company will apply the following principles, subject to applicable law and its actual operating arrangements:</p><h4>3.1. Protection of Client Funds</h4><p>Client funds will be handled in accordance with the legal and regulatory requirements applicable to the contracting entity.</p><p>Where segregation, safeguarding or other client-money protections are legally required, the Company will establish and maintain the required arrangements.</p><h4>3.2. Separation of Responsibilities</h4><p>Where reasonably practicable, the person initiating a payment, the person approving it and the person reconciling it should be different individuals.</p><p>Where staffing levels do not permit full separation, compensating controls and management review must be implemented.</p><h4>3.3. Verified Transactions</h4><p>Deposits and withdrawals must be supported by appropriate transaction records and subjected to the verification and approval checks required by the Company’s procedures.</p><h4>3.4. Traceability</h4><p>The Company will maintain an auditable record of client deposits, withdrawals, refunds, charges, payment references and relevant adjustments.</p><h4>3.5. Risk-Based Controls</h4><p>The level of verification and review will reflect the amount, destination, payment method, client risk profile and other relevant circumstances.</p><h4>3.6. Legal Compliance</h4><p>The Company will not process transactions that are prohibited by applicable law or applicable sanctions and financial crime controls.</p>
                        </motion.div>

                        <motion.div
                            key={3}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>4. CLIENT FUND SAFEGUARDING</h3><p>4.1. The Company will determine and document the arrangements used to receive, hold, transfer and account for client funds.</p><p>4.2. Where required by applicable law, client funds will be maintained separately from the Company’s own operating funds, subject to the relevant legal and regulatory rules.</p><p>4.3. The Company will maintain appropriate records to identify the amounts attributable to individual clients and reconcile those amounts against relevant bank, payment-provider and internal ledger records.</p><p>4.4. Client funds will not be used for purposes prohibited by applicable law or the Company’s contractual obligations.</p><p>4.5. The Company will not describe client funds as guaranteed, insured, segregated or protected by an investor compensation scheme unless the relevant protection genuinely applies and has been accurately disclosed.</p><p>4.6. The Company will provide information about material fund-safeguarding arrangements and limitations where required by law.</p><p>4.7. The legal treatment of client funds in the event of insolvency, a payment-provider failure or another financial event will depend on the actual arrangements and applicable law.</p>
                        </motion.div>

                        <motion.div
                            key={4}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>5. ACCEPTED FUNDING METHODS</h3><p>5.1. The Company may accept deposits through payment methods that it has expressly approved and made available to the relevant Client.</p><p>5.2. Depending on the Company’s actual offering, these methods may include:</p><p className={styles.bulletItem}>• Bank transfer.</p><p className={styles.bulletItem}>• Approved local bank or instant payment methods.</p><p className={styles.bulletItem}>• UPI or other supported local payment systems.</p><p className={styles.bulletItem}>• Approved payment service providers.</p><p className={styles.bulletItem}>• Cryptocurrency transfers using specifically supported assets and networks.</p><p>5.3. The Company will provide the applicable payment instructions through its official website, verified Client Portal or another authorised communication channel.</p><p>5.4. The Company may add, remove or restrict payment methods because of legal requirements, payment-provider limitations, operational considerations or risk management.</p><p>5.5. Clients must not send funds to personal accounts, unofficial wallets or payment addresses that have not been authorised by the Company.</p><p>5.6. The Company will communicate material changes to payment instructions through appropriate official channels and will apply reasonable controls to reduce the risk of payment-instruction fraud.</p>
                        </motion.div>

                        <motion.div
                            key={5}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>6. DEPOSIT PROCEDURE</h3><p>6.1. A Client must log in to the official Client Portal and select an available funding method.</p><p>6.2. The Client must follow the payment instructions provided for the selected method, including any required beneficiary details, reference number, currency, network or transaction identifier.</p><p>6.3. The Company or its authorised payment provider will verify receipt of the payment using available bank records, payment-provider notifications, transaction references or blockchain confirmations, as applicable.</p><p>6.4. The Company may perform additional identity, payment ownership, source-of-funds and sanctions checks before crediting the deposit.</p><p>6.5. Deposits will be credited only after receipt is sufficiently confirmed and any required checks have been completed.</p><p>6.6. The time required to credit a deposit may vary depending on the payment method, banks, intermediary institutions, payment providers, compliance reviews and network confirmations.</p><p>6.7. The Client is responsible for providing correct payment details and complying with the funding instructions.</p><p>6.8. The Company may delay, reject, return or investigate a deposit where information is incomplete, the payment cannot be verified, the source of funds is unclear or a legal or compliance concern arises.</p>
                        </motion.div>

                        <motion.div
                            key={6}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>7. THIRD-PARTY DEPOSITS</h3><p>7.1. The Company generally requires deposits to originate from a bank account, payment account or wallet held in the verified Client’s own name, subject to applicable law and the Company’s approved procedures.</p><p>7.2. Third-party deposits may increase the risk of fraud, unauthorised funding, money laundering and payment disputes.</p><p>7.3. Where third-party funding is prohibited by the Company’s procedures, the payment will be rejected or returned in accordance with applicable law and payment-provider requirements.</p><p>7.4. Where an exception is legally permitted and approved, the Company must complete the required checks on the third party, the relationship to the Client, the source of funds and the purpose of the transfer.</p><p>7.5. The Company may request supporting documents before accepting or returning a third-party payment.</p><p>7.6. No employee may approve a third-party deposit merely to expedite a payment or satisfy a commercial request.</p>
                        </motion.div>

                        <motion.div
                            key={7}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>8. WITHDRAWAL PROCEDURE</h3><p>8.1. Clients may request withdrawals through the official Client Portal or another method approved by the Company.</p><p>8.2. A withdrawal request must include accurate beneficiary details and any information reasonably required to verify the payment.</p><p>8.3. Before processing a withdrawal, the Company may verify:</p><p className={styles.bulletItem}>• The Client’s identity and account status.</p><p className={styles.bulletItem}>• The amount available for withdrawal.</p><p className={styles.bulletItem}>• Any applicable open-position margin requirements.</p><p className={styles.bulletItem}>• Ownership of the destination bank account or wallet.</p><p className={styles.bulletItem}>• The original funding source, where relevant.</p><p className={styles.bulletItem}>• Compliance with applicable sanctions and AML/KYC requirements.</p><p className={styles.bulletItem}>• Any outstanding payment disputes, fraud alerts or legal restrictions.</p><p>8.4. Withdrawals will be processed only after the required checks and approvals are completed.</p><p>8.5. Where required by law or the Company’s disclosed payment procedures, funds may be returned to the original funding source. Any alternative destination must satisfy the Company’s verification requirements and be legally permitted.</p><p>8.6. The Company may request additional documentation before approving a withdrawal.</p><p>8.7. A withdrawal may be delayed or suspended where reasonably necessary to investigate suspected fraud, verify ownership, comply with a legal restriction or address a payment dispute.</p><p>8.8. The Company will not use this Policy as a basis to unlawfully withhold funds due to a Client.</p><p>8.9. The Company will communicate relevant processing information to the Client to the extent permitted by law and operational circumstances.</p>
                        </motion.div>

                        <motion.div
                            key={8}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>9. BANK TRANSFERS</h3><p>9.1. Bank transfers must be made using the beneficiary and bank details officially provided by the Company.</p><p>9.2. The Client must verify the beneficiary name, account number or IBAN, bank name, SWIFT/BIC details and payment reference before submitting a transfer.</p><p>9.3. The Company may use receiving banks, correspondent banks or authorised payment service providers to facilitate transfers, where permitted.</p><p>9.4. Transfers may be delayed by banking hours, public holidays, intermediary-bank checks, incomplete payment information, compliance reviews or other circumstances outside the Company’s reasonable control.</p><p>9.5. Bank charges, intermediary fees and currency conversion costs may apply according to the relevant provider’s terms and the Company’s disclosed fees.</p><p>9.6. The Client must promptly report a duplicate payment, incorrect transfer or suspected fraudulent payment instruction.</p><p>9.7. The Company will investigate reported transfer discrepancies and coordinate with the relevant bank or payment provider where appropriate.</p>
                        </motion.div>

                        <motion.div
                            key={9}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>10. LOCAL PAYMENT METHODS AND PAYMENT SERVICE PROVIDERS</h3><p>10.1. Local payment methods, including UPI where supported, may be offered through approved payment partners.</p><p>10.2. Clients must use the payment instructions generated or confirmed through the official funding process.</p><p>10.3. The Company may require transaction references, payment receipts or other evidence to reconcile a payment.</p><p>10.4. The Company will not treat a screenshot or receipt alone as conclusive evidence that funds have settled.</p><p>10.5. The Company may delay crediting funds until the relevant payment provider confirms the transaction.</p><p>10.6. Reversals, chargebacks, payment disputes and provider investigations will be handled under the applicable provider terms and legal requirements.</p><p>10.7. The Company will communicate any material payment-provider restrictions that affect the Client’s ability to deposit or withdraw.</p>
                        </motion.div>

                        <motion.div
                            key={10}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>11. CRYPTOCURRENCY TRANSFERS</h3><p>This section applies only where cryptocurrency funding or withdrawals are supported by the Company and legally permitted.</p><p>11.1. The Company will identify the accepted cryptocurrency, blockchain network and payment instructions before the Client initiates a transfer.</p><p>11.2. The Client must select the correct asset and network and provide any required wallet address, memo, tag or reference.</p><p>11.3. Sending funds through an unsupported network or to an incorrect address may result in delay or permanent loss. Recovery is not guaranteed.</p><p>11.4. The Company may require the relevant blockchain confirmations before crediting a deposit or releasing a withdrawal.</p><p>11.5. The Company may use blockchain analytics or other screening tools to assess transactions for sanctions exposure, fraud, theft or other financial crime risks.</p><p>11.6. The Company may request evidence of wallet ownership, transaction origin or source of funds where appropriate.</p><p>11.7. Cryptocurrency transfers may be irreversible, and transaction fees may be charged by the relevant network or service provider.</p><p>11.8. Cryptocurrency values can fluctuate significantly. Any conversion into another currency will be subject to the applicable conversion method, price and disclosed fees.</p><p>11.9. The Company may reject, delay or restrict a transfer where required by law or where a material compliance concern needs to be resolved.</p>
                        </motion.div>

                        <motion.div
                            key={11}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>12. PAYMENT VERIFICATION AND FRAUD PREVENTION</h3><p>12.1. The Company will maintain controls designed to detect and prevent unauthorised transfers, impersonation, payment-instruction fraud and account takeover.</p><p>12.2. Controls may include:</p><p className={styles.bulletItem}>• Identity verification and account authentication.</p><p className={styles.bulletItem}>• Verification of payment ownership.</p><p className={styles.bulletItem}>• Confirmation of beneficiary changes.</p><p className={styles.bulletItem}>• Multi-factor authentication where available.</p><p className={styles.bulletItem}>• Transaction limits and risk-based review.</p><p className={styles.bulletItem}>• Screening of relevant payment details.</p><p className={styles.bulletItem}>• Monitoring of unusual account access or payment behaviour.</p><p className={styles.bulletItem}>• Independent approval of higher-risk transactions.</p><p className={styles.bulletItem}>• Confirmation of material changes through a previously verified communication channel.</p><p>12.3. Employees must not change payment instructions solely on the basis of an unverified email, telephone call or messaging request.</p><p>12.4. Suspected fraudulent transfers must be escalated promptly to Compliance, Finance or the designated incident-response contact.</p><p>12.5. The Company may suspend a payment or restrict an Account where reasonably necessary to prevent suspected fraud or comply with legal obligations.</p>
                        </motion.div>

                        <motion.div
                            key={12}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>13. WITHDRAWAL APPROVAL AND INTERNAL CONTROLS</h3><p>13.1. The Company will maintain a documented approval process for withdrawals.</p><p>13.2. Withdrawal approval may take into account the transaction amount, destination, client risk rating, payment method and any relevant compliance alerts.</p><p>13.3. Higher-risk or unusual withdrawals may require additional verification or approval from an authorised senior employee.</p><p>13.4. Where reasonably practicable, the individual who initiates a payment must not be the sole person responsible for approving and reconciling that payment.</p><p>13.5. All manual adjustments, exceptional payments and overrides must be supported by a documented reason and appropriate authorisation.</p><p>13.6. No employee may bypass a legal restriction, sanctions control or mandatory verification requirement.</p><p>13.7. Approval thresholds and processing limits will be defined in the Company’s internal operating procedures and reviewed periodically.</p>
                        </motion.div>

                        <motion.div
                            key={13}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>14. FEES, CURRENCY CONVERSION AND TRANSFER COSTS</h3><p>14.1. Deposits and withdrawals may incur bank fees, payment-provider fees, intermediary charges, blockchain network fees or currency conversion costs.</p><p>14.2. Any fee charged directly by the Company must be disclosed in accordance with applicable law and the relevant client terms.</p><p>14.3. Exchange rates used for currency conversion will be determined by the applicable payment provider, bank or disclosed Company procedure.</p><p>14.4. The amount received by the Client may differ from the amount sent because of third-party charges or currency conversion.</p><p>14.5. The Company will maintain records of fees and adjustments applied to client accounts.</p>
                        </motion.div>

                        <motion.div
                            key={14}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>15. REJECTED, DELAYED OR RETURNED TRANSFERS</h3><p>15.1. A transfer may be rejected, delayed or returned where:</p><p className={styles.bulletItem}>a. The beneficiary information is incorrect or incomplete.</p><p className={styles.bulletItem}>b. The source or destination account cannot be verified.</p><p className={styles.bulletItem}>c. The payment is received from an unapproved third party.</p><p className={styles.bulletItem}>d. The transfer triggers a legitimate fraud or compliance concern.</p><p className={styles.bulletItem}>e. The payment provider or receiving institution rejects the transfer.</p><p className={styles.bulletItem}>f. A sanctions restriction or legal prohibition applies.</p><p className={styles.bulletItem}>g. The payment method is unsupported.</p><p>15.2. Where a transfer is returned, the amount received back by the Company may differ because of third-party charges, conversion movements or provider deductions.</p><p>15.3. The Company will investigate payment discrepancies and communicate relevant information where appropriate and legally permitted.</p><p>15.4. The Company will retain records of the rejection, return, investigation and any refund or adjustment.</p>
                        </motion.div>

                        <motion.div
                            key={15}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>16. RECONCILIATION AND FINANCIAL RECORDS</h3><p>16.1. The Company will maintain appropriate records of deposits, withdrawals, refunds, fees, payment adjustments and client account balances.</p><p>16.2. Relevant bank, payment-provider, blockchain and internal ledger records will be reconciled at a frequency appropriate to the Company’s operations, risk profile and applicable legal requirements.</p><p>16.3. Unmatched or unexplained transactions will be investigated and escalated to the responsible Finance or Compliance personnel.</p><p>16.4. Corrections to client balances must be supported by evidence and approved in accordance with the Company’s internal controls.</p><p>16.5. The Company will maintain an audit trail for manual entries, exceptional adjustments and payment approvals.</p><p>16.6. Reconciliation discrepancies must be resolved promptly, with material or repeated discrepancies reported to senior management.</p>
                        </motion.div>

                        <motion.div
                            key={16}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>17. SUSPICIOUS TRANSACTIONS AND AML CONTROLS</h3><p>17.1. All deposits and withdrawals remain subject to the Company’s AML/KYC Policy.</p><p>17.2. The Company may review activity that is inconsistent with the Client’s profile, includes unexplained third-party funding, involves unusual payment patterns or otherwise raises financial crime concerns.</p><p>17.3. Clients may be required to provide additional information about the origin, ownership or purpose of funds.</p><p>17.4. Where required by law, the Company will report suspicious activity to the competent authority and comply with any related restrictions.</p><p>17.5. The Company will not disclose confidential reporting or investigation information where disclosure is prohibited by law.</p>
                        </motion.div>

                        <motion.div
                            key={17}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>18. CLIENT RESPONSIBILITIES</h3><p>Clients must:</p><p className={styles.bulletItem}>• Use only authorised funding instructions.</p><p className={styles.bulletItem}>• Provide accurate payment and beneficiary details.</p><p className={styles.bulletItem}>• Use payment accounts and wallets in accordance with the Company’s approved procedures.</p><p className={styles.bulletItem}>• Cooperate with reasonable verification and compliance requests.</p><p className={styles.bulletItem}>• Protect their login credentials and account access.</p><p className={styles.bulletItem}>• Report unauthorised payments or suspected fraud promptly.</p><p className={styles.bulletItem}>• Avoid using the Company’s services for unlawful activity.</p><p className={styles.bulletItem}>• Verify the supported asset and network before making cryptocurrency transfers.</p><p className={styles.bulletItem}>• Retain payment confirmations and relevant transaction references.</p><p className={styles.bulletItem}>• Notify the Company of material changes to their verified account or payment details.</p>
                        </motion.div>

                        <motion.div
                            key={18}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>19. COMPLAINTS AND PAYMENT DISPUTES</h3><p>19.1. Clients may report deposit or withdrawal issues through the Company’s official customer support channels.</p><p>19.2. The Client should provide their Account number, transaction reference, payment method, date, amount and supporting evidence.</p><p>19.3. The Company will investigate the issue and coordinate with relevant banks or payment providers where appropriate.</p><p>19.4. The Company will communicate the outcome or relevant progress to the Client, subject to legal and confidentiality restrictions.</p><p>19.5. Nothing in this Policy limits a Client’s mandatory legal rights or the right to contact a competent regulator or dispute-resolution body where available.</p>
                        </motion.div>

                        <motion.div
                            key={19}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>20. INCIDENT MANAGEMENT</h3><p>20.1. Suspected unauthorised transfers, payment fraud, data breaches, unexplained reconciliation differences and other material fund-security incidents must be escalated promptly.</p><p>20.2. The Company will take reasonable steps to contain the incident, preserve evidence, assess potential losses and prevent further unauthorised activity.</p><p>20.3. Where appropriate, the Company may contact the relevant bank, payment provider, technology provider, law enforcement agency or regulator.</p><p>20.4. Required notifications will be made within the timeframes prescribed by applicable law.</p><p>20.5. The Company will document the incident, its investigation, corrective measures and any lessons learned.</p>
                        </motion.div>

                        <motion.div
                            key={20}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>21. RECORD RETENTION AND CONFIDENTIALITY</h3><p>21.1. The Company will retain fund-transfer records, payment confirmations, reconciliation records, approval logs, client instructions and relevant compliance evidence for the periods required by applicable law.</p><p>21.2. Access to payment and financial records will be restricted to authorised personnel.</p><p>21.3. Records may be disclosed to competent authorities, auditors, banks, payment providers or other parties where legally required or appropriately authorised.</p><p>21.4. Personal and financial information will be handled in accordance with applicable data protection requirements and the Company’s Privacy Policy.</p>
                        </motion.div>

                        <motion.div
                            key={21}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>22. POLICY REVIEW AND AMENDMENTS</h3><p>22.1. This Policy will be reviewed at least annually and whenever material changes occur in applicable law, the Company’s business model, payment methods or risk profile.</p><p>22.2. Amendments must be approved by the authorised person or governing body designated by the Company.</p><p>22.3. Employees responsible for fund transfers will be informed of relevant changes and trained on revised procedures.</p><p>22.4. Material changes affecting Clients will be communicated in accordance with the Company’s contractual obligations and applicable law.</p>
                        </motion.div>

                        <motion.div
                            key={22}
                            className={styles.item}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3>23. APPROVAL</h3><p>This Policy is effective from the date of approval by the Company’s authorised governing body or senior management.</p><p className={styles.signatureBlock}>Approved By: FIFO Markets Compliance Officer</p><p className={styles.signatureBlock}>For: FIFO Markets Financial Ltd</p><p className={styles.signatureBlock}>Signature: __________________________________</p><p className={styles.signatureBlock}>Date: ______________________________________</p><p className={styles.signatureBlock}>Next Review Date: ___________________________</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Call to Action Section */}
            <VisionSection />
        </main>
    );
}
