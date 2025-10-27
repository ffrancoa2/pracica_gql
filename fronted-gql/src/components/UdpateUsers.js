import React, { useState, useEffect } from "react";
import { useMutation, gql } from "@apollo/client";

const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String, $email: String) {
    updateUser(id: $id, name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

function UpdateUsers({ selectedUser }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [updateUser, { loading, error }] = useMutation(UPDATE_USER);

  useEffect(() => {
    if (selectedUser) {
      setId(selectedUser.id);
      setName(selectedUser.name);
      setEmail(selectedUser.email);
    }
  }, [selectedUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateUser({ variables: { id, name, email } });
    alert("Usuario actualizado correctamente");
  };

  return (
    <div>
      <h2>Actualizar Usuario</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="ID del usuario"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />
        <input
          placeholder="Nuevo nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Nuevo email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Actualizando..." : "Actualizar"}
        </button>
      </form>
      {error && <p>Error: {error.message}</p>}
    </div>
  );
}

export default UpdateUsers;
