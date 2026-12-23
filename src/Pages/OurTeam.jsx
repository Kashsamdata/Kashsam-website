import { useState } from 'react';
import { teamDepartments } from '../data/team';

// Helper to get initials for placeholder avatars
const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
};

function Avatar({ member, styles }) {
  const [failed, setFailed] = useState(false);
  if (!member.photo || failed) {
    return <div style={styles.avatarPlaceholder}>{getInitials(member.name)}</div>;
  }
  return (
    <div style={{ ...styles.avatarPlaceholder, padding: '3px', overflow: 'hidden' }}>
      <img
        src={member.photo}
        alt={member.name}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block' }}
      />
    </div>
  );
}

export default function OurTeam() {
  const styles = {
    pageWrapper: {
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      padding: '60px 20px',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
    },
    badge: {
      display: 'inline-block',
      backgroundColor: '#eff6ff',
      color: '#2563eb',
      fontSize: '13px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      padding: '6px 16px',
      borderRadius: '20px',
      marginBottom: '12px',
    },
    title: {
      fontSize: '38px',
      fontWeight: '800',
      color: '#0f172a',
      margin: '0',
      letterSpacing: '-0.5px',
    },
    deptSection: {
      marginBottom: '55px',
    },
    deptHeaderContainer: {
      textAlign: 'center',
      marginBottom: '30px',
    },
    deptTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0',
      display: 'inline-block',
      position: 'relative',
      paddingBottom: '8px',
    },
    deptUnderline: {
      content: '""',
      position: 'absolute',
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '40px',
      height: '3px',
      backgroundColor: '#2563eb',
      borderRadius: '2px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 280px))',
      gap: '24px',
      justifyContent: 'center',
      justifyItems: 'center',
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #e2e8f0',
      padding: '30px 20px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '100%',
      maxWidth: '280px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -1px rgba(0, 0, 0, 0.02)',
      transition: 'all 0.3s ease',
      position: 'relative',
    },
    avatarPlaceholder: {
      width: '84px',
      height: '84px',
      borderRadius: '50%',
      backgroundColor: '#e0f2fe',
      color: '#0369a1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      fontWeight: '700',
      marginBottom: '18px',
      border: '2px solid #bae6fd',
    },
    name: {
      fontSize: '17px',
      fontWeight: '700',
      color: '#0f172a',
      margin: '0 0 6px 0',
    },
    role: {
      fontSize: '13px',
      color: '#64748b',
      margin: '0',
      lineHeight: '1.4',
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        
        {/* Page Header */}
        <div style={styles.header}>
          <span style={styles.badge}>Our People</span>
          <h1 style={styles.title}>Meet Our Leadership & Experts</h1>
        </div>

        {/* Departments Loop */}
        {teamDepartments.map((dept, index) => (
          <div key={index} style={styles.deptSection}>
            <div style={styles.deptHeaderContainer}>
              <h2 style={styles.deptTitle}>
                {dept.department}
                <div style={styles.deptUnderline}></div>
              </h2>
            </div>
            
            <div style={styles.grid}>
              {dept.members.map((member, idx) => (
                <div 
                  key={idx} 
                  style={styles.card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 12px 20px -3px rgba(0, 0, 0, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -1px rgba(0, 0, 0, 0.02)';
                  }}
                >

                  {/* Photo, or initials if there is no photo / it fails to load */}
                  <Avatar member={member} styles={styles} />

                  {/* Member Details */}
                  <h3 style={styles.name}>{member.name}</h3>
                  <p style={styles.role}>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}