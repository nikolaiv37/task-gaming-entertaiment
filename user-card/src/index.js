import React from 'react';
import ReactDOM from 'react-dom';

const App = () => (
  <div>
    <h1>User Card Module</h1>
    <p>This module exposes the UserCard component via Module Federation.</p>
  </div>
);

ReactDOM.render(<App />, document.getElementById('root'));