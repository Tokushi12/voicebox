import React, { useState, useEffect } from 'react';
import './App.css';
import { userAPI, feedbackAPI, voteAPI } from './services/api.jsx';

// Import components
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import AdminLoginPage from './components/AdminLoginPage';
import AdminSignupPage from './components/AdminSignupPage';
import AdminPage from './components/AdminPage';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PostCard from './components/PostCard';

// Import modal components
import CreateSuggestionModal from './components/modals/CreateSuggestionModal';
import ViewPostModal from './components/modals/ViewPostModal';
import UpdateUserModal from './components/modals/UpdateUserModal';
import ChangePasswordModal from './components/modals/ChangePasswordModal';
import ForgotPasswordModal from './components/modals/ForgotPasswordModal';
import ReportProblemModal from './components/modals/ReportProblemModal';
import TermsPoliciesModal from './components/modals/TermsPoliciesModal';
import LanguageModal from './components/modals/LanguageModal';
import ThemeModal from './components/modals/ThemeModal';
import NotificationsModal from './components/modals/NotificationsModal';
import Notification from './components/Notification';

const VoiceBox = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showModal, setShowModal] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [notification, setNotification] = useState(null);
  
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  
  const [loginForm, setLoginForm] = useState({ idNumber: '', password: '' });
  const [signupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    userType: '',
    idNumber: '',
    password: ''
  });
  
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  
  const [newSuggestion, setNewSuggestion] = useState({
    title: '',
    category: '',
    description: ''
  });
  
  const [passwordForm, setPasswordForm] = useState({
    password: '',
    confirmPassword: ''
  });
  
  const [resetForm, setResetForm] = useState({
    idNumber: '',
    password: '',
    confirmPassword: ''
  });
  
  const [updateUserForm, setUpdateUserForm] = useState({
    firstName: '',
    lastName: '',
    userType: '',
    idNumber: ''
  });

  // Load users and posts from backend on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load users
        const usersData = await userAPI.getAll();
        setUsers(usersData);

        // Load feedback/posts
        const feedbackData = await feedbackAPI.getAll();
        // Map backend data to frontend format
        const mappedPosts = feedbackData.map(fb => ({
          id: fb.feedbackId,
          userId: fb.userId,
          title: fb.title,
          description: fb.feedbackDesc,
          category: fb.category,
          author: fb.author,
          upvotes: fb.upVotesCount,
          downvotes: fb.downVotesCount,
          votedBy: [] // We'll handle votes separately
        }));
        setPosts(mappedPosts);

        // Check if user is logged in (from localStorage)
        const savedCurrentUser = localStorage.getItem('voicebox_current_user');
        if (savedCurrentUser) {
          const user = JSON.parse(savedCurrentUser);
          setCurrentUser(user);
          setIsLoggedIn(true);
          
          // Check if user is admin
          if (user.userType && user.userType.toLowerCase() === 'admin') {
            setIsAdmin(true);
            setCurrentPage('admin');
          } else {
            setCurrentPage('home');
          }
        }

        // Load theme preference
        const savedTheme = localStorage.getItem('voicebox_theme');
        if (savedTheme === 'dark') {
          setIsDarkTheme(true);
          document.body.classList.add('dark-theme');
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // Save current user to localStorage when it changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('voicebox_current_user', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // Helper function to show notifications
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
  };

  const handleSignup = async () => {
    if (!signupForm.firstName || !signupForm.lastName || !signupForm.userType || !signupForm.idNumber || !signupForm.password) {
      showNotification('Please fill all fields', 'warning');
      return;
    }

    try {
      const newUser = {
        firstName: signupForm.firstName,
        lastName: signupForm.lastName,
        userType: signupForm.userType,
        idNumber: signupForm.idNumber,
        userPassword: signupForm.password
      };

      const createdUser = await userAPI.create(newUser);
      setUsers([...users, createdUser]);
      
      setSignupForm({
        firstName: '',
        lastName: '',
        userType: '',
        idNumber: '',
        password: ''
      });
      setCurrentPage('login');
      showNotification('Account created successfully!', 'success');
    } catch (error) {
      console.error('Error creating user:', error);
      showNotification('Error creating account. Please try again.', 'error');
    }
  };

  const handleAdminSignup = async () => {
    if (!signupForm.firstName || !signupForm.lastName || !signupForm.idNumber || !signupForm.password) {
      showNotification('Please fill all fields', 'warning');
      return;
    }

    try {
      const newAdmin = {
        firstName: signupForm.firstName,
        lastName: signupForm.lastName,
        userType: 'admin',
        idNumber: signupForm.idNumber,
        userPassword: signupForm.password
      };

      const createdAdmin = await userAPI.create(newAdmin);
      setUsers([...users, createdAdmin]);
      
      setSignupForm({
        firstName: '',
        lastName: '',
        userType: '',
        idNumber: '',
        password: ''
      });
      setCurrentPage('adminLogin');
      showNotification('Admin account created successfully! Please login.', 'success');
    } catch (error) {
      console.error('Error creating admin account:', error);
      showNotification('Error creating admin account. Please try again.', 'error');
    }
  };

  const handleLogin = async () => {
    // Validate fields are not empty
    if (!loginForm.idNumber || !loginForm.password) {
      showNotification('Please enter both ID number and password', 'warning');
      return;
    }

    // Validate ID number and password are not just whitespace
    if (loginForm.idNumber.trim() === '' || loginForm.password.trim() === '') {
      showNotification('Please enter valid credentials', 'warning');
      return;
    }

    try {
      const allUsers = await userAPI.getAll();
      
      // Check if user with this ID number exists
      const userWithId = allUsers.find(u => u.idNumber === loginForm.idNumber);
      
      if (!userWithId) {
        showNotification('ID number not found. Please check your ID number or sign up.', 'error');
        return;
      }
      
      // Check if password matches
      if (userWithId.userPassword !== loginForm.password) {
        showNotification('Incorrect password. Please try again.', 'error');
        return;
      }
      
      // Login successful
      setCurrentUser(userWithId);
      setIsLoggedIn(true);
      setIsAdmin(false);
      setCurrentPage('home');
      setLoginForm({ idNumber: '', password: '' });
      showNotification('Login successful!', 'success');
    } catch (error) {
      console.error('Error logging in:', error);
      showNotification('Error connecting to server. Please try again.', 'error');
    }
  };

  const handleAdminLogin = async () => {
    // Validate fields are not empty
    if (!loginForm.idNumber || !loginForm.password) {
      showNotification('Please enter both ID number and password', 'warning');
      return;
    }

    // Validate ID number and password are not just whitespace
    if (loginForm.idNumber.trim() === '' || loginForm.password.trim() === '') {
      showNotification('Please enter valid credentials', 'warning');
      return;
    }

    try {
      const allUsers = await userAPI.getAll();
      
      // Check if user with this ID number exists
      const userWithId = allUsers.find(u => u.idNumber === loginForm.idNumber);
      
      if (!userWithId) {
        showNotification('ID number not found. Please check your admin ID number.', 'error');
        return;
      }
      
      // Check if it's an admin account
      if (userWithId.userType.toLowerCase() !== 'admin') {
        showNotification('This account does not have admin privileges.', 'error');
        return;
      }
      
      // Check if password matches
      if (userWithId.userPassword !== loginForm.password) {
        showNotification('Incorrect password. Please try again.', 'error');
        return;
      }
      
      // Admin login successful
      setCurrentUser(userWithId);
      setIsLoggedIn(true);
      setIsAdmin(true);
      setCurrentPage('admin');
      setLoginForm({ idNumber: '', password: '' });
      showNotification('Admin login successful!', 'success');
    } catch (error) {
      console.error('Error logging in:', error);
      showNotification('Error connecting to server. Please try again.', 'error');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    setIsAdmin(false);
    setCurrentPage('login');
    localStorage.removeItem('voicebox_current_user');
    setShowSidebar(false);
  };

  const handleCreateSuggestion = async () => {
    if (!newSuggestion.title || !newSuggestion.category || !newSuggestion.description) {
      showNotification('Please fill all fields', 'warning');
      return;
    }

    try {
      const newFeedback = {
        userId: currentUser.userId,
        title: newSuggestion.title,
        feedbackDesc: newSuggestion.description,
        category: newSuggestion.category,
        author: `${currentUser.firstName} ${currentUser.lastName}`,
        status: 'Pending',
        upVotesCount: 0,
        downVotesCount: 0
      };

      const createdFeedback = await feedbackAPI.create(newFeedback);
      
      // Map to frontend format
      const newPost = {
        id: createdFeedback.feedbackId,
        userId: createdFeedback.userId,
        title: createdFeedback.title,
        description: createdFeedback.feedbackDesc,
        category: createdFeedback.category,
        author: createdFeedback.author,
        upvotes: createdFeedback.upVotesCount,
        downvotes: createdFeedback.downVotesCount,
        votedBy: []
      };

      setPosts([newPost, ...posts]);
      setNewSuggestion({ title: '', category: '', description: '' });
      setShowModal(null);
      showNotification('Suggestion created successfully!', 'success');
    } catch (error) {
      console.error('Error creating feedback:', error);
      showNotification('Error creating suggestion. Please try again.', 'error');
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await feedbackAPI.delete(postId);
      setPosts(posts.filter(post => post.id !== postId));
      showNotification('Suggestion deleted successfully!', 'success');
    } catch (error) {
      console.error('Error deleting feedback:', error);
      showNotification('Error deleting suggestion. Please try again.', 'error');
    }
  };

  const handleVote = async (postId, voteType) => {
    try {
      // Check if user already voted
      const post = posts.find(p => p.id === postId);
      const hasVoted = post.votedBy?.includes(currentUser.userId);
      
      if (hasVoted) {
        return;
      }

      // Create vote record
      const voteData = {
        userId: currentUser.userId,
        feedbackId: postId,
        voteType: voteType === 'upvotes' ? 'upvote' : 'downvote'
      };

      await voteAPI.create(voteData);

      // Update feedback vote count
      const updatedFeedback = {
        ...post,
        upVotesCount: voteType === 'upvotes' ? post.upvotes + 1 : post.upvotes,
        downVotesCount: voteType === 'downvotes' ? post.downvotes + 1 : post.downvotes
      };

      // Map to backend format
      const backendFeedback = {
        userId: post.userId,
        title: post.title,
        feedbackDesc: post.description,
        category: post.category,
        author: post.author,
        status: 'Pending',
        upVotesCount: updatedFeedback.upVotesCount,
        downVotesCount: updatedFeedback.downVotesCount
      };

      await feedbackAPI.update(postId, backendFeedback);

      // Update local state
      setPosts(posts.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            [voteType]: p[voteType] + 1,
            votedBy: [...(p.votedBy || []), currentUser.userId]
          };
        }
        return p;
      }));
    } catch (error) {
      console.error('Error voting:', error);
      showNotification('Error voting. Please try again.', 'error');
    }
  };

  const handleUpdateUserInfo = async () => {
    if (!updateUserForm.firstName || !updateUserForm.lastName || !updateUserForm.userType || !updateUserForm.idNumber) {
      showNotification('Please fill all fields', 'warning');
      return;
    }

    try {
      const updatedUser = {
        firstName: updateUserForm.firstName,
        lastName: updateUserForm.lastName,
        userType: updateUserForm.userType,
        idNumber: updateUserForm.idNumber,
        userPassword: currentUser.userPassword
      };

      const updated = await userAPI.update(currentUser.userId, updatedUser);
      setCurrentUser(updated);
      setUsers(users.map(u => u.userId === currentUser.userId ? updated : u));
      setShowModal(null);
      showNotification('User information updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating user:', error);
      showNotification('Error updating information. Please try again.', 'error');
    }
  };

  const handleChangePassword = async () => {
    if (!passwordForm.password || !passwordForm.confirmPassword) {
      showNotification('Please fill all fields', 'warning');
      return;
    }
    if (passwordForm.password !== passwordForm.confirmPassword) {
      showNotification('Passwords do not match', 'error');
      return;
    }

    try {
      const updatedUser = {
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        userType: currentUser.userType,
        idNumber: currentUser.idNumber,
        userPassword: passwordForm.password
      };

      const updated = await userAPI.update(currentUser.userId, updatedUser);
      setCurrentUser(updated);
      setUsers(users.map(u => u.userId === currentUser.userId ? updated : u));
      setPasswordForm({ password: '', confirmPassword: '' });
      setShowModal(null);
      showNotification('Password changed successfully!', 'success');
    } catch (error) {
      console.error('Error changing password:', error);
      showNotification('Error changing password. Please try again.', 'error');
    }
  };

  const handleResetPassword = async () => {
    if (!resetForm.idNumber || !resetForm.password || !resetForm.confirmPassword) {
      showNotification('Please fill all fields', 'warning');
      return;
    }
    if (resetForm.password !== resetForm.confirmPassword) {
      showNotification('Passwords do not match', 'error');
      return;
    }

    try {
      // Find user by ID number
      const user = users.find(u => u.idNumber === resetForm.idNumber);
      if (!user) {
        showNotification('User with this ID number not found', 'error');
        return;
      }

      const updatedUser = {
        firstName: user.firstName,
        lastName: user.lastName,
        userType: user.userType,
        idNumber: user.idNumber,
        userPassword: resetForm.password
      };

      const updated = await userAPI.update(user.userId, updatedUser);
      setUsers(users.map(u => u.userId === user.userId ? updated : u));
      setResetForm({ idNumber: '', password: '', confirmPassword: '' });
      setShowModal(null);
      showNotification('Password reset successfully! You can now login with your new password.', 'success');
    } catch (error) {
      console.error('Error resetting password:', error);
      showNotification('Error resetting password. Please try again.', 'error');
    }
  };

  const openUpdateUserModal = () => {
    setUpdateUserForm({
      firstName: currentUser.firstName,
      lastName: currentUser.lastName,
      userType: currentUser.userType,
      idNumber: currentUser.idNumber
    });
    setShowModal('updateUser');
  };

  const toggleTheme = (theme) => {
    if (theme === 'dark') {
      setIsDarkTheme(true);
      document.body.classList.add('dark-theme');
      localStorage.setItem('voicebox_theme', 'dark');
    } else {
      setIsDarkTheme(false);
      document.body.classList.remove('dark-theme');
      localStorage.setItem('voicebox_theme', 'light');
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === '' || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const latestPost = posts[0];

  if (currentPage === 'login' && !isLoggedIn) {
    return (
      <>
        <LoginPage
          loginForm={loginForm}
          setLoginForm={setLoginForm}
          handleLogin={handleLogin}
          setCurrentPage={setCurrentPage}
          setShowModal={setShowModal}
        />
        {showModal === 'forgotPassword' && (
          <ForgotPasswordModal
            resetForm={resetForm}
            setResetForm={setResetForm}
            handleResetPassword={handleResetPassword}
            onClose={() => setShowModal(null)}
            isAdmin={false}
          />
        )}
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </>
    );
  }

  if (currentPage === 'signup' && !isLoggedIn) {
    return (
      <>
        <SignupPage
          signupForm={signupForm}
          setSignupForm={setSignupForm}
          handleSignup={handleSignup}
          setCurrentPage={setCurrentPage}
        />
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </>
    );
  }

  if (currentPage === 'adminLogin' && !isLoggedIn) {
    return (
      <>
        <AdminLoginPage
          loginForm={loginForm}
          setLoginForm={setLoginForm}
          handleLogin={handleAdminLogin}
          setCurrentPage={setCurrentPage}
          setShowModal={setShowModal}
        />
        {showModal === 'forgotPassword' && (
          <ForgotPasswordModal
            resetForm={resetForm}
            setResetForm={setResetForm}
            handleResetPassword={handleResetPassword}
            onClose={() => setShowModal(null)}
            isAdmin={true}
          />
        )}
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </>
    );
  }

  if (currentPage === 'adminSignup' && !isLoggedIn) {
    return (
      <>
        <AdminSignupPage
          signupForm={signupForm}
          setSignupForm={setSignupForm}
          handleAdminSignup={handleAdminSignup}
          setCurrentPage={setCurrentPage}
        />
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </>
    );
  }

  // Admin dashboard - check if logged in as admin
  if (isLoggedIn && isAdmin) {
    return (
      <div className="main-container">
        <AdminPage
          posts={posts}
          onDeletePost={handleDeletePost}
          onLogout={handleLogout}
          setShowModal={setShowModal}
          openUpdateUserModal={openUpdateUserModal}
          currentUser={currentUser}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isDarkTheme={isDarkTheme}
          toggleTheme={toggleTheme}
        />
        
        {showModal === 'updateUser' && (
          <UpdateUserModal
            updateUserForm={updateUserForm}
            setUpdateUserForm={setUpdateUserForm}
            handleUpdateUserInfo={handleUpdateUserInfo}
            onClose={() => setShowModal(null)}
            isAdmin={true}
          />
        )}

        {showModal === 'changePassword' && (
          <ChangePasswordModal
            passwordForm={passwordForm}
            setPasswordForm={setPasswordForm}
            handleChangePassword={handleChangePassword}
            onClose={() => setShowModal(null)}
          />
        )}
      </div>
    );
  }

  // Regular user dashboard
  return (
    <div className="main-container">
      <Header showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

      <div className="main-flex">
        <div className="main-content">
          <div className="latest-activity-section">
            <div className="section-header">
              <h2 className="section-title">Latest Activity</h2>
              <button
                onClick={() => setShowModal('createSuggestion')}
                className="create-suggestion-button"
              >
                CREATE SUGGESTION
              </button>
            </div>
            {latestPost ? (
              <div className="latest-post">
                <h3 className="latest-post-title">{latestPost.title}</h3>
                <p className="latest-post-author">By: {latestPost.author}</p>
                <p className="latest-post-description">{latestPost.description}</p>
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state-text">No Recent Activity Yet!</p>
                <button
                  onClick={() => setShowModal('createSuggestion')}
                  className="create-suggestion-button"
                >
                  CREATE SUGGESTION
                </button>
              </div>
            )}
          </div>

          <div className="all-posts-section">
            <div className="all-posts-header">
              <h2 className="all-posts-title">All Posts</h2>
              <div className="search-filters">
                <input
                  type="text"
                  placeholder="Search"
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="category-filter"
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
            </div>
            <div className="posts-list">
              {filteredPosts.length > 0 ? (
                filteredPosts.map(post => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onClick={() => setShowModal({ type: 'viewPost', post })}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <p className="no-posts-message">No posts yet. Create the first one!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <Sidebar
          currentUser={currentUser}
          setShowModal={setShowModal}
          handleLogout={handleLogout}
          openUpdateUserModal={openUpdateUserModal}
          showSidebar={showSidebar}
        />
      </div>

      {showModal === 'createSuggestion' && (
        <CreateSuggestionModal
          newSuggestion={newSuggestion}
          setNewSuggestion={setNewSuggestion}
          handleCreateSuggestion={handleCreateSuggestion}
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal?.type === 'viewPost' && (
        <ViewPostModal
          post={showModal.post}
          currentUser={currentUser}
          handleVote={handleVote}
          onClose={() => setShowModal(null)}
          updateModalPost={(updatedPost) => setShowModal({ type: 'viewPost', post: updatedPost })}
        />
      )}

      {showModal === 'updateUser' && (
        <UpdateUserModal
          updateUserForm={updateUserForm}
          setUpdateUserForm={setUpdateUserForm}
          handleUpdateUserInfo={handleUpdateUserInfo}
          onClose={() => setShowModal(null)}
          isAdmin={false}
        />
      )}

      {showModal === 'changePassword' && (
        <ChangePasswordModal
          passwordForm={passwordForm}
          setPasswordForm={setPasswordForm}
          handleChangePassword={handleChangePassword}
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'reportProblem' && (
        <ReportProblemModal
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'termsPolicies' && (
        <TermsPoliciesModal
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'language' && (
        <LanguageModal
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'theme' && (
        <ThemeModal
          isDarkTheme={isDarkTheme}
          toggleTheme={toggleTheme}
          onClose={() => setShowModal(null)}
        />
      )}

      {showModal === 'notifications' && (
        <NotificationsModal
          onClose={() => setShowModal(null)}
        />
      )}

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default VoiceBox;