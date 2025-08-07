import React from 'react';
import { Link } from 'react-router-dom'; // ✅ import Link
import '../Styles/reset.css';
import '../Styles/utils.css';
import '../Styles/layout.css';

function ArticleCard({ article }) {
    return (
        <div className="article-card card">
            <div className="article-image">
                <Link to={`/article/${article.id}`}>
                    <img src={article.featuredImage} alt={article.title} />
                </Link>
            </div>
            <div className="article-content">
                <span className="article-category">{article.category}</span>
                <h3 className="article-title">
                    <Link to={`/article/${article.id}`}>{article.title}</Link>
                </h3>
                <p className="article-excerpt">{article.excerpt}</p>
                <div className="article-meta">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                </div>
            </div>
        </div>
    );
}

export default ArticleCard;
