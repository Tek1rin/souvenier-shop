import AdminSidebar from "../components/AdminSidebar";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import "./Admin.css";

export default function AdminProducts() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const [showForm, setShowForm] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock_quantity: "",
    category_id: "",
    image_url: "",
  });

  const [editingProduct, setEditingProduct] = useState(null);

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  const saveProduct = async () => {
    try {
      let res;

      if (editingProduct) {
        res = await fetch(
          `http://localhost:3000/products/${editingProduct.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(newProduct),
          },
        );

        const updatedProduct = await res.json();

        setProducts(
          products.map((product) =>
            product.id === updatedProduct.id ? updatedProduct : product,
          ),
        );
      } else {
        res = await fetch("http://localhost:3000/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newProduct),
        });

        const createdProduct = await res.json();

        setProducts([...products, createdProduct]);
      }

      setEditingProduct(null);

      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await fetch(`http://localhost:3000/products/${id}`, {
        method: "DELETE",
      });

      setProducts(products.filter((product) => product.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Управління товарами</h1>

        <button
          onClick={() => {
            setEditingProduct(null);

            setNewProduct({
              name: "",
              description: "",
              price: "",
              stock_quantity: "",
              category_id: "",
              image_url: "",
            });

            setShowForm(true);
          }}
        >
          Додати товар
        </button>

        {showForm && (
          <div className="admin-form">
            <input
              placeholder="Назва"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  name: e.target.value,
                })
              }
            />

            <textarea
              placeholder="Опис"
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  description: e.target.value,
                })
              }
            />

            <input
              placeholder="Ціна"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  price: e.target.value,
                })
              }
            />

            <input
              placeholder="Залишок"
              value={newProduct.stock_quantity}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  stock_quantity: e.target.value,
                })
              }
            />

            <input
              placeholder="Категорія"
              value={newProduct.category_id}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  category_id: e.target.value,
                })
              }
            />

            <input
              placeholder="/images/example.jpg"
              value={newProduct.image_url}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  image_url: e.target.value,
                })
              }
            />

            <button onClick={saveProduct}>Зберегти</button>
          </div>
        )}

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Назва</th>
              <th>Ціна</th>
              <th>Залишок</th>
              <th>Дії</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>

                <td>{product.name}</td>

                <td>{product.price}</td>

                <td>{product.stock_quantity}</td>

                <td>
                  <button
                    onClick={() => {
                      setEditingProduct(product);

                      setNewProduct(product);

                      setShowForm(true);
                    }}
                  >
                    ✏️
                  </button>
                  <button onClick={() => deleteProduct(product.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
