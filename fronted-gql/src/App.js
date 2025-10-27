import React, { useState } from 'react';
import { ApolloProvider } from '@apollo/client';
import client from './ApolloClient';
import Users from './components/Users';
import CreateUsers from './components/CreateUsers';
import UpdateUsers from './components/UdpateUsers';
import './App.css'

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <ApolloProvider client={client}>
      <div className="container">
        <h1>CRUD GraphQL + React</h1>
        <CreateUsers />
        <Users onEdit={setSelectedUser} />
        <UpdateUsers selectedUser={selectedUser} />
      </div>
    </ApolloProvider>
  );
}

export default App;
