import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { blogsContent } from '../content/blogs';
import { SEO } from '../components/common/SEO';
import { ClockIcon } from '../components/common/Icons';
import { FinalCTA } from '../components/sections/FinalCTA';
import './Blogs.css';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogsContent.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
      />

      <article className="blog-detail-article">
        {/* Article Header */}
        <header className="blog-detail-header">
          <div className="container container-narrow">
            <Link to="/blogs" className="back-link">
              ← Back to All Articles
            </Link>

            <div className="blog-detail-meta">
              <span className="eyebrow-badge">{post.category}</span>
              <span className="blog-read-time">
                <ClockIcon size={14} />
                <span>{post.readTime}</span>
              </span>
              <span className="blog-date">{post.publishedAt}</span>
            </div>

            <h1 className="blog-detail-title">{post.title}</h1>
            <p className="blog-detail-lead">{post.excerpt}</p>
          </div>
        </header>

        {/* Article Content */}
        <div className="section">
          <div className="container container-narrow">
            <div className="blog-content-body">
              {post.content.map((paragraph, idx) => (
                <p key={idx} className="blog-p">{paragraph}</p>
              ))}
            </div>

            <div className="author-byline-card">
              <div className="byline-avatar">MM</div>
              <div className="byline-text">
                <strong>Mukesh Maurya</strong>
                <span>Lead Technical Architect &amp; Founder, Mauryan Technologies</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <FinalCTA />
    </>
  );
};
