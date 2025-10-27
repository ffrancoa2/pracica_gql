import React from "react";
import { useQuery, gql } from "@apollo/client";
import DeleteUser from "./DeleteUsers";

const GET_USERS = gql`
  query {
    users {
      id
      name
      email
    }
  }
`;

function Users({ onEdit }) {
  const { loading, error, data, refetch } = useQuery(GET_USERS);

  if (loading) return <p>Cargando usuarios...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <button onClick={() => refetch()}>Actualizar lista</button>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => onEdit(user)}>Editar</button>
                <DeleteUser id={user.id} onDeleted={refetch} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
