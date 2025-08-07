import React, { useState } from 'react';
import { Search } from 'lucide-react';
import '../Styles/reset.css';
import '../Styles/utils.css';
import '../Styles/layout.css';

function SearchBar({ onSearch }) {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(searchQuery);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="search-form"
            style={{
                display: 'flex',
                alignItems: 'center',
                maxWidth: '600px',
                margin: '0 auto 2rem auto',
            }}
        >
            <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-2)',
                    width: '100%',
                    border: '1px solid var(--color-gray-300)',
                }}
            />
            <button
                type="submit"
                className="btn btn-primary"
                style={{
                    marginLeft: 'var(--space-1)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-1) var(--space-2)',
                    display: 'flex',
                    alignItems: 'center',
                }}
            >
                <Search size={18} style={{ marginRight: '4px' }} /> Search
            </button>
        </form>
    );
}

export default SearchBar;
