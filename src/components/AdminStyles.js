import styled from 'styled-components'

export const AdminContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 50px 24px;
  color: #102b4e;

  h2 {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .admin-exito {
    background-color: #e6f7f2;
    color: #087f5b;
    padding: 15px;
    border-radius: 10px;
    border-left: 4px solid #009e88;
    margin: 20px 0;
  }

  .admin-tabla-container {
    overflow-x: auto;
    margin-top: 25px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: white;
    box-shadow: 0 4px 15px rgba(16, 43, 78, 0.06);
  }

  .admin-tabla {
    width: 100%;
    min-width: 800px;
    border-collapse: collapse;
  }

  .admin-tabla th {
    background-color: #102b4e;
    color: white;
    padding: 18px 15px;
    text-align: left;
    font-size: 14px;
  }

  .admin-tabla td {
    padding: 16px 15px;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: middle;
  }

  .admin-tabla tbody tr:hover {
    background-color: #f0f8f7;
  }

  .admin-tabla img {
    width: 100px;
    height: 75px;
    object-fit: contain;
    border-radius: 8px;
  }

  .admin-acciones {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .admin-editar,
  .admin-eliminar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 9px 14px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .admin-editar {
    background-color: #e0f2fe;
    color: #0369a1;
  }

  .admin-editar:hover {
    background-color: #bae6fd;
  }

  .admin-eliminar {
    background-color: #fee2e2;
    color: #b91c1c;
  }

  .admin-eliminar:hover {
    background-color: #fecaca;
  }

  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .admin-formulario {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 750px;
    padding: 30px;
    margin: 25px 0;
    background-color: #f4faf9;
    border: 1px solid #d5e9e5;
    border-radius: 16px;
  }

  .admin-formulario h3 {
    font-size: 24px;
    margin-bottom: 10px;
  }

  .admin-formulario label {
    font-weight: 600;
    font-size: 14px;
  }

  .admin-formulario input,
  .admin-formulario textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background-color: white;
    color: #102b4e;
    font-family: inherit;
  }

  .admin-formulario input:focus,
  .admin-formulario textarea:focus {
    outline: 2px solid #009e88;
    outline-offset: 2px;
  }

  .admin-formulario-botones,
  .modal-botones {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 15px;
  }

  .admin-formulario-botones button,
  .modal-botones button {
    padding: 12px 20px;
    border-radius: 8px;
    border: none;
    font-weight: 600;
    cursor: pointer;
  }

  .modal-eliminar {
    width: calc(100% - 32px);
    max-width: 460px;
    padding: 30px;
    border: none;
    border-radius: 18px;
    color: #102b4e;
    background-color: white;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
  }

  .modal-eliminar::backdrop {
    background-color: rgba(16, 43, 78, 0.55);
  }

  .modal-eliminar h3 {
    color: #b91c1c;
    margin-bottom: 20px;
  }

  .modal-botones {
    justify-content: flex-end;
  }

  @media (max-width: 768px) {
    padding: 30px 15px;

    h2 {
      font-size: 26px;
    }

    .admin-formulario {
      padding: 20px;
    }

    .admin-formulario-botones button {
      flex: 1;
    }
  }
`