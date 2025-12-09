import React, { useState } from 'react';
import ConfirmDeleteModal from './modals/ConfirmDeleteModal';

const AdminPage = ({ 
  posts, 
  onDeletePost, 
  onLogout, 
  setShowModal,
  openUpdateUserModal,
  currentUser,
  searchQuery,
  setSearchQuery,
  isDarkTheme,
  toggleTheme
}) => {
  const [showProfile, setShowProfile] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === '' || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (postId, postTitle) => {
    setDeleteConfirm({ id: postId, title: postTitle });
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      onDeletePost(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="admin-header-left">
          <h1 className="admin-title">Admin Dashboard</h1>
          <p className="admin-subtitle">Manage Suggestions</p>
        </div>
        <div className="admin-header-right">
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="admin-action-button admin-profile-button"
          >
            <span className="profile-icon">👤</span>
            Profile
          </button>
          <button onClick={onLogout} className="admin-logout-button">
            Logout
          </button>
        </div>
      </div>

      {showProfile && (
        <div className="admin-profile-card">
          <div className="admin-profile-header">
            <div className="admin-profile-avatar">
              <span className="avatar-icon">👤</span>
            </div>
            <div className="admin-profile-info">
              <h3 className="admin-profile-name">
                {currentUser.firstName} {currentUser.lastName}
              </h3>
              <p className="admin-profile-id">ID: {currentUser.idNumber}</p>
              <span className="admin-profile-badge">Administrator</span>
            </div>
          </div>
          <div className="admin-profile-actions">
            <button 
              onClick={() => {
                setShowProfile(false);
                openUpdateUserModal();
              }}
              className="profile-action-button"
            >
              <span>✏️</span>
              Edit Profile
            </button>
            <button 
              onClick={() => {
                setShowProfile(false);
                setShowModal('changePassword');
              }}
              className="profile-action-button"
            >
              <span>🔒</span>
              Change Password
            </button>
            <button 
              onClick={() => toggleTheme(isDarkTheme ? 'light' : 'dark')}
              className="profile-action-button"
            >
              <span>{isDarkTheme ? '☀️' : '🌙'}</span>
              {isDarkTheme ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      )}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="stat-number">{posts.length}</div>
          <div className="stat-label">Total Suggestions</div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-number">{filteredPosts.length}</div>
          <div className="stat-label">Filtered Results</div>
        </div>
      </div>

      <div className="admin-search-section">
        <input
          type="text"
          placeholder="Search suggestions by title, description, or author..."
          className="admin-search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          className="admin-category-filter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Academic & Curriculum Concerns">Academic & Curriculum Concerns</option>
          <option value="Campus Facilities & Maintenance">Campus Facilities & Maintenance</option>
          <option value="School Services & Administration">School Services & Administration</option>
          <option value="Student Activities & Campus Events">Student Activities & Campus Events</option>
          <option value="IT & Online System Issues">IT & Online System Issues</option>
        </select>
      </div>

      <div className="admin-suggestions-list">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div key={post.id} className="admin-suggestion-card">
              <div className="admin-suggestion-header">
                <div className="admin-suggestion-title-section">
                  <h3 className="admin-suggestion-title">{post.title}</h3>
                  <span className="admin-suggestion-category">{post.category}</span>
                </div>
                <button
                  onClick={() => handleDelete(post.id, post.title)}
                  className="admin-delete-button"
                >
                  Delete
                </button>
              </div>
              <p className="admin-suggestion-author">By: {post.author}</p>
              <p className="admin-suggestion-description">{post.description}</p>
              <div className="admin-suggestion-votes">
                <span className="vote-badge upvote">👍 {post.upvotes}</span>
                <span className="vote-badge downvote">👎 {post.downvotes}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="admin-empty-state">
            <p>No suggestions found.</p>
          </div>
        )}
      </div>

      {deleteConfirm && (
        <ConfirmDeleteModal
          suggestionTitle={deleteConfirm.title}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
};

export default AdminPage;
