'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './blogList.module.scss';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData';

const ITEMS_PER_PAGE = 6;
const EASE = [0.16, 1, 0.3, 1];

function Meta({ post, hideReadTime }) {
    return (
        <div className={styles.meta}>
            <strong>{post.category}</strong>
            <span>{post.date}{!hideReadTime && ` • ${post.readTime}`}</span>
        </div>
    );
}

// Visual cue only: the title link covers the whole card
function ReadMore() {
    return (
        <span className={styles.readMore} aria-hidden="true">
            READ MORE
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
        </span>
    );
}

export default function BlogList() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);

    // Filter posts by category
    const filteredPosts = useMemo(() => {
        if (activeCategory === 'All') return BLOG_POSTS;
        return BLOG_POSTS.filter((post) => post.category === activeCategory);
    }, [activeCategory]);

    // Handle Category change
    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        setCurrentPage(1);
    };

    // The first three posts are featured on page one; the rest fill the grid
    const hasFeatured = filteredPosts.length >= 3;
    const showFeatured = hasFeatured && currentPage === 1;
    const [lead, ...others] = filteredPosts.slice(0, 3);

    const gridPosts = useMemo(
        () => (hasFeatured ? filteredPosts.slice(3) : filteredPosts),
        [filteredPosts, hasFeatured]
    );
    const totalPages = Math.max(1, Math.ceil(gridPosts.length / ITEMS_PER_PAGE));
    const pagePosts = gridPosts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    // Posts left over from full rows of three become wide cards, so no row has a hole
    const firstWide = pagePosts.length - (pagePosts.length % 3);
    const rows = [pagePosts.slice(0, firstWide), pagePosts.slice(firstWide)];

    return (
        <section className={styles.blogSection} data-nav-tone="dark">
            <div className="container-md">
                {/* ── Quick Links / Category Filter ── */}
                <div className={styles.quickLinks}>
                    <h2>Quick links</h2>
                    <div className={styles.tabs}>
                        {BLOG_CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => handleCategoryClick(cat)}
                                    className={isActive ? styles.active : undefined}
                                    aria-label={`Filter by ${cat}`}
                                    aria-pressed={isActive}
                                >
                                    {cat}
                                    {isActive && (
                                        <motion.span
                                            className={styles.tabLine}
                                            layoutId="blogTabLine"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── Featured: lead story + two beside it ── */}
                <AnimatePresence mode="wait">
                    {showFeatured && (
                        <motion.div
                            key={`featured-${activeCategory}`}
                            className={styles.featured}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.55, ease: EASE }}
                        >
                            <article className={styles.lead}>
                                <Image src={lead.image} alt="" fill sizes="(max-width: 1024px) 100vw, 800px" />
                                <div className={styles.leadText}>
                                    <Meta post={lead} />
                                    <h3><Link href={`/blog/${lead.slug}`}>{lead.title}</Link></h3>
                                    <p>{lead.summary}</p>
                                    <ReadMore />
                                </div>
                            </article>

                            <div className={styles.side}>
                                {others.map((post) => (
                                    <article key={post.id} className={styles.sideCard}>
                                        <Image src={post.image} alt="" fill sizes="(max-width: 1024px) 100vw, 450px" />
                                        <div className={styles.sideText}>
                                            <Meta post={post} hideReadTime />
                                            <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                                            <p>{post.summary}</p>
                                            <ReadMore />
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {pagePosts.length > 0 && (
                    <div className={styles.latestHeader}>
                        <h2>{showFeatured || activeCategory === 'All' ? 'Latest Articles' : `Articles in ${activeCategory}`}</h2>
                        <span>{filteredPosts.length} {filteredPosts.length === 1 ? 'Insight' : 'Insights'}</span>
                    </div>
                )}

                {rows.map((posts, row) => posts.length > 0 && (
                    <div
                        key={`${activeCategory}-${currentPage}-${row}`}
                        className={row === 0 ? styles.grid : `${styles.wideGrid} ${posts.length === 1 ? styles.single : ''}`}
                    >
                        {posts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                className={styles.card}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
                            >
                                <div className={styles.picture}>
                                    <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 430px" />
                                </div>
                                <div>
                                    <Meta post={post} />
                                    <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                                    <p>{post.summary}</p>
                                    <ReadMore />
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ))}

                {filteredPosts.length === 0 && (
                    <div className={styles.emptyState}>
                        <p>No articles found for the selected category.</p>
                        <button type="button" onClick={() => handleCategoryClick('All')}>
                            View All Articles
                        </button>
                    </div>
                )}

                {/* ── Sleek Pagination ────────────────────────────────────────── */}
                {totalPages > 1 && (
                    <div className={styles.paginationWrap}>
                        <button
                            type="button"
                            className={styles.navBtn}
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            aria-label="Previous page"
                        >
                            <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                                <path d="M5 9L1 5L5 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>PREV</span>
                        </button>

                        <div className={styles.pageNumbers}>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <button
                                    key={pageNum}
                                    type="button"
                                    onClick={() => setCurrentPage(pageNum)}
                                    className={`${styles.pageBtn} ${currentPage === pageNum ? styles.pageActive : ''}`}
                                    aria-label={`Page ${pageNum}`}
                                >
                                    {pageNum}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            className={styles.navBtn}
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            aria-label="Next page"
                        >
                            <span>NEXT</span>
                            <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                                <path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
