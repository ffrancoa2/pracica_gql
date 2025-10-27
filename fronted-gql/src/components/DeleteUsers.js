import React from "react";
import { useMutation, gql } from "@apollo/client";

const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id) {
      id
      name
    }
  }
`;

function DeleteUser({ id, onDeleted }) {
  const [deleteUser, { loading, error }] = useMutation(DELETE_USER, {
    onCompleted: onDeleted,
  });

  const handleDelete = async () => {
    const confirm = window.confirm("¿Seguro que quieres eliminar este usuario?");
    if (!confirm) return;

    try {
      await deleteUser({ variables: { id } });
      alert("Usuario eliminado correctamente");
    } catch (err) {
      console.error("Error eliminando usuario:", err);
    }
  };

  return (
    <>
      <button onClick={handleDelete} disabled={loading}>
        {loading ? "Eliminando..." : "Eliminar"}
      </button>
      {error && <p>Error: {error.message}</p>}
    </>
  );
}

export default DeleteUser;
