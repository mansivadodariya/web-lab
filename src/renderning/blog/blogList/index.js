'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './blogList.module.scss';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blogData';

const ITEMS_PER_PAGE = 6;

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

    // Split into featured top 3 and remaining
    const isFirstPage = currentPage === 1;
    const showFeaturedSplit = isFirstPage && filteredPosts.length >= 3;

    const featuredLead = showFeaturedSplit ? filteredPosts[0] : null;
    const featuredSubList = showFeaturedSplit ? [filteredPosts[1], filteredPosts[2]] : [];
    
    // Remaining posts for the 3-column grid
    const remainingPosts = useMemo(() => {
        if (showFeaturedSplit) {
            return filteredPosts.slice(3);
        }
        return filteredPosts;
    }, [filteredPosts, showFeaturedSplit]);

    // Pagination for remaining posts
    const totalPages = Math.max(1, Math.ceil(remainingPosts.length / ITEMS_PER_PAGE));
    const paginatedGridPosts = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return remainingPosts.slice(start, start + ITEMS_PER_PAGE);
    }, [remainingPosts, currentPage]);

    return (
        <section className={styles.blogSection}>
            <div className="container-xl">
                {/* ── Quick Links / Category Filter ───────────────────────────── */}
                <div className={styles.quickLinks}>
                    <div className={styles.titleWrap}>
                        <motion.h2
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            Quick links
                        </motion.h2>
                    </div>

                    <motion.div
                        className={styles.categoriesBar}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        {BLOG_CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => handleCategoryClick(cat)}
                                    className={`${styles.categoryBtn} ${isActive ? styles.active : ''}`}
                                    aria-label={`Filter by ${cat}`}
                                >
                                    <span>{cat}</span>
                                    {isActive && (
                                        <motion.div
                                            className={styles.activePillHighlight}
                                            layoutId="activePill"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </motion.div>
                </div>

                {/* ── Featured Split Layout (Lead + 2 Stacked Subcards) ───────── */}
                <AnimatePresence mode="wait">
                    {showFeaturedSplit && (
                        <motion.div
                            key={`featured-${activeCategory}`}
                            className={styles.featuredGrid}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.5 }}
                        >
                            {/* Lead Feature Article */}
                            {featuredLead && (
                                <article className={styles.leadCard}>
                                    <div className={styles.leadImageWrap}>
                                        <Link href={`/blog/${featuredLead.slug}`} className={styles.imgLink}>
                                            <Image
                                                src={featuredLead.image}
                                                alt={featuredLead.title}
                                                width={800}
                                                height={490}
                                                className={styles.leadImg}
                                            />
                                        </Link>
                                    </div>

                                    <div className={styles.leadDetails}>
                                        <div className={styles.cardHeaderRow}>
                                            <span className={styles.categoryBadge}>{featuredLead.category}</span>
                                            <span className={styles.dateMeta}>{featuredLead.date} • {featuredLead.readTime}</span>
                                        </div>

                                        <h3 className={styles.cardTitle}>
                                            <Link href={`/blog/${featuredLead.slug}`}>
                                                {featuredLead.title}
                                            </Link>
                                        </h3>

                                        <p className={styles.cardExcerpt}>{featuredLead.summary}</p>

                                        <div className={styles.cardDivider} />

                                        <Link href={`/blog/${featuredLead.slug}`} className={styles.readMoreLink}>
                                            <span>READ MORE</span>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </Link>
                                    </div>
                                </article>
                            )}

                            {/* 2 Stacked Subgrid Articles */}
                            <div className={styles.subGridCol}>
                                {featuredSubList.map((post) => (
                                    <article key={post.id} className={styles.subCard}>
                                        <div className={styles.subHeader}>
                                            <span className={styles.categoryBadge}>{post.category}</span>
                                            <span className={styles.dateMeta}>{post.date}</span>
                                        </div>

                                        <h3 className={styles.subTitle}>
                                            <Link href={`/blog/${post.slug}`}>
                                                {post.title}
                                            </Link>
                                        </h3>

                                        <p className={styles.subExcerpt}>{post.summary}</p>

                                        <div className={styles.cardDivider} />

                                        <Link href={`/blog/${post.slug}`} className={styles.readMoreLink}>
                                            <span>READ MORE</span>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Latest Articles Heading (if featured is shown) ──────────── */}
                {paginatedGridPosts.length > 0 && (
                    <div className={styles.latestHeader}>
                        <h3>{showFeaturedSplit ? 'Latest Articles' : `Articles in ${activeCategory}`}</h3>
                        <span className={styles.articlesCount}>{filteredPosts.length} Insights</span>
                    </div>
                )}

                {/* ── 3-Column Articles Grid ─────────────────────────────────── */}
                {paginatedGridPosts.length > 0 ? (
                    <motion.div
                        className={styles.articlesGrid}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, staggerChildren: 0.08 }}
                    >
                        {paginatedGridPosts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                className={styles.blogCard}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: index * 0.06 }}
                            >
                                <div className={styles.thumbnailWrapper}>
                                    <Link href={`/blog/${post.slug}`} className={styles.thumbLink}>
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            width={600}
                                            height={340}
                                            className={styles.thumbImg}
                                        />
                                    </Link>
                                    <span className={styles.thumbPill}>{post.category}</span>
                                </div>

                                <div className={styles.cardBody}>
                                    <div className={styles.cardMeta}>
                                        <span>{post.date}</span>
                                        <span className={styles.metaDot}>•</span>
                                        <span>{post.readTime}</span>
                                    </div>

                                    <h4 className={styles.cardHeading}>
                                        <Link href={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h4>

                                    <p className={styles.cardDesc}>{post.summary}</p>

                                    <div className={styles.cardDivider} />

                                    <Link href={`/blog/${post.slug}`} className={styles.cardAction}>
                                        <span>READ MORE</span>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </motion.div>
                ) : (
                    <div className={styles.emptyState}>
                        <p>No articles found for the selected category.</p>
                        <button
                            type="button"
                            className={styles.resetBtn}
                            onClick={() => handleCategoryClick('All')}
                        >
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
