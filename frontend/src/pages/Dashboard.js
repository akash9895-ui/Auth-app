import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/dashboard');
      setDashboardData(response.data.dashboard);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load dashboard data.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>

      {/* Navbar */}
      <nav style={styles.nav}>
        <span style={styles.navBrand}>🔐 AuthApp</span>
        <div style={styles.navRight}>
          <span style={styles.navUser}>👋 {user?.name}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        <h1 style={styles.pageTitle}>Dashboard</h1>
        <p style={styles.pageSubtitle}>
          Welcome back! Here's your overview.
        </p>

        {error && <div style={styles.errorBox}>{error}</div>}

        {dashboardData && (
          <>
            {/* Stats */}
            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <span style={styles.statIcon}>👤</span>
                <p style={styles.statLabel}>Account Status</p>
                <p style={{ ...styles.statValue, color: '#4caf50' }}>
                  {dashboardData.stats.accountStatus}
                </p>
              </div>

              <div style={styles.statCard}>
                <span style={styles.statIcon}>📅</span>
                <p style={styles.statLabel}>Days as Member</p>
                <p style={{ ...styles.statValue, color: '#2196f3' }}>
                  {dashboardData.user.daysSinceJoined === 0
                    ? 'Today!'
                    : `${dashboardData.user.daysSinceJoined} days`}
                </p>
              </div>

              <div style={styles.statCard}>
                <span style={styles.statIcon}>🕐</span>
                <p style={styles.statLabel}>Last Login</p>
                <p style={{ ...styles.statValue, color: '#9c27b0' }}>
                  {formatDate(dashboardData.stats.lastLogin)}
                </p>
              </div>
            </div>

            {/* Profile Card */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Your Profile</h2>

              <div style={styles.profileRow}>
                <span style={styles.profileLabel}>Full Name</span>
                <span style={styles.profileValue}>
                  {dashboardData.user.name}
                </span>
              </div>

              <div style={styles.profileRow}>
                <span style={styles.profileLabel}>Email</span>
                <span style={styles.profileValue}>
                  {dashboardData.user.email}
                </span>
              </div>

              <div style={styles.profileRow}>
                <span style={styles.profileLabel}>Member Since</span>
                <span style={styles.profileValue}>
                  {formatDate(dashboardData.user.memberSince)}
                </span>
              </div>

              <div style={styles.profileRow}>
                <span style={styles.profileLabel}>User ID</span>
                <span style={styles.profileValue}>
                  #{dashboardData.user.id}
                </span>
              </div>
            </div>

            {/* Recent Activity */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Recent Activity</h2>
              {dashboardData.recentActivity.map((item) => (
                <div key={item.id} style={styles.activityItem}>
                  <span style={styles.activityIcon}>📌</span>
                  <div>
                    <p style={styles.activityAction}>{item.action}</p>
                    <p style={styles.activityTime}>
                      {formatDate(item.time)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f6fa',
    fontFamily: "'Segoe UI', sans-serif"
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '18px',
    color: '#666'
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 24px',
    height: '64px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  navBrand: {
    fontWeight: '700',
    fontSize: '20px'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  navUser: {
    fontSize: '14px',
    opacity: 0.9
  },
  logoutBtn: {
    padding: '8px 18px',
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.4)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600'
  },
  main: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '32px 24px'
  },
  pageTitle: {
    margin: '0 0 8px',
    fontSize: '32px',
    color: '#1a1a2e'
  },
  pageSubtitle: {
    margin: '0 0 32px',
    color: '#666',
    fontSize: '16px'
  },
  errorBox: {
    background: '#fff0f0',
    border: '1px solid #ffcdd2',
    color: '#c62828',
    padding: '12px 16px',
    borderRadius: '8px',
    marginBottom: '24px'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px'
  },
  statCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    textAlign: 'center'
  },
  statIcon: {
    fontSize: '28px'
  },
  statLabel: {
    margin: '8px 0 4px',
    color: '#666',
    fontSize: '13px',
    fontWeight: '500'
  },
  statValue: {
    margin: 0,
    fontSize: '22px',
    fontWeight: '700'
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    marginBottom: '24px'
  },
  cardTitle: {
    margin: '0 0 20px',
    fontSize: '18px',
    color: '#1a1a2e',
    fontWeight: '700'
  },
  profileRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0'
  },
  profileLabel: {
    color: '#666',
    fontSize: '14px',
    fontWeight: '500'
  },
  profileValue: {
    color: '#1a1a2e',
    fontSize: '14px',
    fontWeight: '600'
  },
  activityItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0'
  },
  activityIcon: {
    fontSize: '18px',
    marginTop: '2px'
  },
  activityAction: {
    margin: '0 0 4px',
    fontWeight: '600',
    color: '#1a1a2e',
    fontSize: '14px'
  },
  activityTime: {
    margin: 0,
    color: '#999',
    fontSize: '12px'
  }
};

export default Dashboard;