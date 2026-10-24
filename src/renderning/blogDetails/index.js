'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './blogDetails.module.scss';
import Button from '@/components/button';
import VisionSection from '../company/visionSection';
import { getRelatedBlogs } from '@/data/blogData';

export default function BlogDetailsRendering({ blog }) {
    const [copied, setCopied] = useState(false);

    if (!blog) {
        return (
            <main className={styles.notFoundWrapper}>
                <div className="container-xl">
                    <div className={styles.notFoundBox}>
                        <h2>Article Not Found</h2>
                        <p>The insight article you are looking for does not exist or may have been moved.</p>
                        <Link href="/blog">
                            <Button text="← Back to All Insights" />
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const relatedBlogs = getRelatedBlogs(blog.id, blog.category, 3);

    const handleCopyLink = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    };

    return (
        <main>
            {/* ── 1. Dark Mode Hero Banner ───────────────────────────────── */}
            <section className={styles.detailsHero}>
                <div className="container-xl">
                    {/* Back link */}
                    <motion.div
                        className={styles.backLinkWrap}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Link href="/blog" className={styles.backLink}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            <span>Back to Insights</span>
                        </Link>
                    </motion.div>

                    {/* Meta Info */}
                    <motion.div
                        className={styles.metaInfo}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                    >
                        <span className={styles.authorBadge}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            <span>{blog.author}</span>
                        </span>
                        <span className={styles.dot}>•</span>
                        <span className={styles.date}>{blog.date}</span>
                        <span className={styles.dot}>•</span>
                        <span className={styles.readTime}>{blog.readTime}</span>
                        <span className={styles.dot}>•</span>
                        <span className={styles.categoryBadge}>{blog.category}</span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {blog.title}
                    </motion.h1>

                    {/* High-Res Banner Image with Ambient Backlight Glow */}
                    <motion.div
                        className={styles.bannerWrapper}
                        initial={{ opacity: 0, scale: 0.97, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className={styles.imageOverlayContainer}>
                            <Image
                                src={blog.image}
                                alt={blog.title}
                                width={1200}
                                height={520}
                                priority
                                className={styles.bannerImage}
                            />
                        </div>
                        <div className={styles.ambientGlow} />
                    </motion.div>
                </div>
            </section>

            {/* ── 2. White Article Body & Takeaways ───────────────────────── */}
            <article className={styles.detailsBody}>
                <div className="container-xl">
                    <div className={styles.contentWrapper}>
                        {/* Lead Intro Paragraph */}
                        {blog.intro && (
                            <p className={styles.introParagraph}>{blog.intro}</p>
                        )}

                        {/* Key Takeaways Box */}
                        {blog.keyTakeaways && blog.keyTakeaways.length > 0 && (
                            <div className={styles.takeawaysBox}>
                                <div className={styles.takeawaysHeader}>
                                    <div className={styles.takeawayIconSquircle}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                        </svg>
                                    </div>
                                    <h4>Key Takeaways & Market Highlights</h4>
                                </div>
                                <ul className={styles.takeawaysList}>
                                    {blog.keyTakeaways.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Structured Sections */}
                        {blog.sections && blog.sections.map((section, idx) => (
                            <section key={idx} className={styles.articleSection}>
                                <h2>{section.heading}</h2>

                                {section.content && section.content.map((p, pIdx) => (
                                    <p key={pIdx}>{p}</p>
                                ))}

                                {section.quote && (
                                    <blockquote className={styles.quoteBlock}>
                                        <p>&ldquo;{section.quote}&rdquo;</p>
                                    </blockquote>
                                )}

                                {section.bullets && (
                                    <ul className={styles.bulletList}>
                                        {section.bullets.map((b, bIdx) => (
                                            <li key={bIdx}>{b}</li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}

                        {/* Tags and Share Row */}
                        <div className={styles.tagShareRow}>
                            <div className={styles.tagList}>
                                {blog.tags && blog.tags.map((tag) => (
                                    <span key={tag} className={styles.tagPill}>
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <div className={styles.shareButtons}>
                                <span className={styles.shareLabel}>SHARE:</span>
                                <button
                                    type="button"
                                    onClick={handleCopyLink}
                                    className={styles.shareBtn}
                                    aria-label="Copy link"
                                    title="Copy article link"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                    </svg>
                                    <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                                </button>
                            </div>
                        </div>

                        {/* CTA Box (Compare Account Types) */}
                        <div className={styles.ctaBox}>
                            <h3>Not sure which account fits your trading style?</h3>
                            <p>
                                Compare Standard, Plus, and Pro plans side by side. Explore features, pricing, and benefits to choose the best fit.
                            </p>
                            <div className={styles.center}>
                                <Link href="/account-type">
                                    <Button text="Compare FIFO Markets Account Types" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            {/* ── 3. Related Insights ────────────────────────────────────── */}
            {relatedBlogs.length > 0 && (
                <section className={styles.insights}>
                    <div className="container-xl">
                        <div className={styles.insightsHeader}>
                            <h2>Related Insights</h2>
                        </div>

                        <div className={styles.insightsGrid}>
                            {relatedBlogs.map((post) => (
                                <article key={post.id} className={styles.relatedCard}>
                                    <div className={styles.relatedThumbWrapper}>
                                        <Link href={`/blog/${post.slug}`}>
                                            <Image
                                                src={post.image}
                                                alt={post.title}
                                                width={400}
                                                height={240}
                                                className={styles.relatedThumb}
                                            />
                                        </Link>
                                        <span className={styles.relatedBadge}>{post.category}</span>
                                    </div>

                                    <div className={styles.relatedBody}>
                                        <div className={styles.relatedMeta}>
                                            <span>{post.date}</span>
                                            <span>•</span>
                                            <span>{post.readTime}</span>
                                        </div>

                                        <h3 className={styles.relatedTitle}>
                                            <Link href={`/blog/${post.slug}`}>
                                                {post.title}
                                            </Link>
                                        </h3>

                                        <p className={styles.relatedExcerpt}>{post.summary}</p>

                                        <div className={styles.relatedDivider} />

                                        <Link href={`/blog/${post.slug}`} className={styles.relatedLink}>
                                            <span>READ MORE</span>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── 4. Vision Section ──────────────────────────────────────── */}
            <VisionSection />
        </main>
    );
}
