import React from 'react';
import { useQuery, gql } from '@apollo/client';
import './App.css';

const UserCard = React.lazy(() => import('userCard/UserCard'));

const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
      avatar
    }
  }
`;

const App = () => {
  const { loading, error, data } = useQuery(GET_USERS);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">Error loading users: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>User Dashboard</h1>
        <p>Module Federation Demo</p>
      </header>
      
      <React.Suspense fallback={<div className="loading">Loading component...</div>}>
        <div className="user-grid">
          {data.users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </React.Suspense>
    </div>
  );
};

export default App;