import React from 'react';
import { Link } from 'react-router-dom';
import { blogsContent } from '../content/blogs';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import { ArrowRight, ClockIcon } from '../components/common/Icons';
import './Blogs.css';

export const BlogsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Founder Guides &amp; Technical Insights"
        description="Practical engineering perspectives for non-technical founders navigating websites, ecommerce engines, and software decisions."
      />

      {/* Hero */}
      <section className="blogs-hero">
        <div className="container container-narrow">
          <span className="eyebrow-badge">Technical Insights</span>
          <h1 className="blogs-hero-title">Engineering Clarity for Founders</h1>
          <p className="blogs-hero-subtitle">
            No agency buzzwords, no confusing technical acronyms. Just honest frameworks to help you make sound technical decisions for your business.
          </p>
        </div>
      </section>

      {/* Blog Posts List */}
      <section className="section">
        <div className="container container-narrow">
          <div className="blogs-grid">
            {blogsContent.map((post) => (
              <article key={post.slug} className="blog-card">
                <div className="blog-card-meta">
                  <span className="blog-category-tag">{post.category}</span>
                  <span className="blog-read-time">
                    <ClockIcon size={13} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h2 className="blog-card-title">
                  <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="blog-card-excerpt">{post.excerpt}</p>

                <div className="blog-card-footer">
                  <span className="blog-publish-date">{post.publishedAt}</span>
                  <Link to={`/blogs/${post.slug}`} className="read-article-link">
                    <span>Read Article</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
};
