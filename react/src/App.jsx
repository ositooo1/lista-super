import { useState } from "react";
import "./App.css";

export default function App() {
  // Estado único del formulario
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    categoria: ""
  });

  // Productos e ID
  const [productos, setProductos] = useState([]);
  const [id, setId] = useState(1);

  // Maneja cambios en cualquier input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  // Agrega un producto nuevo
  const agregar = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.precio || !form.categoria) {
      return alert("Completa todo");
    }

    setProductos([
      ...productos,
      { 
        id, 
        nombre: form.nombre, 
        precio: parseFloat(form.precio), 
        categoria: form.categoria,
        comprado: false 
      }
    ]);

    setId(id + 1);
    setForm({ nombre: "", precio: "", categoria: "" });
  };

  // Eliminar producto
  const eliminar = (id) => {
    setProductos(productos.filter(p => p.id !== id));
  };

  // Marcar como comprado
  const toggleComprado = (id) => {
    const nuevosProductos = productos.map(p => {
      if (p.id === id) {
        return { ...p, comprado: !p.comprado };
      }
      return p;
    });
    setProductos(nuevosProductos);
  };

  // Filtrar productos pendientes y comprados
  const pendientes = productos.filter(p => !p.comprado);
  const comprados = productos.filter(p => p.comprado);

  return (
    <div className="container">
      <h1>Lista de Supermercado</h1>

      <form onSubmit={agregar}>
        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={form.precio}
          onChange={handleChange}
        />
        <select
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
        >
          <option value="">Categoría</option>
          <option>Alimentos</option>
          <option>Bebidas</option>
          <option>Limpieza</option>
          <option>Otros</option>
        </select>
        <button type="submit">Agregar</button>
      </form>

      <h2>Productos pendientes</h2>
      <ul>
        {pendientes.map(p => (
          <li key={p.id}>
            #{p.id} {p.nombre} - ${p.precio} ({p.categoria})
            <button onClick={() => eliminar(p.id)}>❌</button>
            <button onClick={() => toggleComprado(p.id)}>
              Marcar como comprado
            </button>
          </li>
        ))}
      </ul>

      <h2>Productos comprados</h2>
      <ul>
        {comprados.map(p => (
          <li key={p.id} >
            #{p.id} {p.nombre} - ${p.precio} ({p.categoria})
            <button onClick={() => eliminar(p.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
