import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();

app.use(express.json());

app.use(cors());

const { Pool } = pg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Souvenier_shop",
  password: "P4rtyT1me1",
  port: 5432,
});

app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});

app.get("/products/category/:categoryId", async (req, res) => {
  const { categoryId } = req.params;

  const result = await pool.query(
    "SELECT * FROM products WHERE category_id = $1",
    [categoryId],
  );

  res.json(result.rows);
});

app.get("/products/category/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM products
      WHERE category_id = $1
      `,
      [categoryId],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id");

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.post("/products", async (req, res) => {
  try {
    const { name, description, price, image_url, stock_quantity, category_id } =
      req.body;

    const result = await pool.query(
      `
      INSERT INTO products
      (
        name,
        description,
        price,
        image_url,
        stock_quantity,
        category_id
      )
      VALUES
      (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6
      )
      RETURNING *
      `,
      [name, description, price, image_url, stock_quantity, category_id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description, price, image_url, stock_quantity, category_id } =
      req.body;

    const result = await pool.query(
      `
      UPDATE products
      SET
        name = $1,
        description = $2,
        price = $3,
        image_url = $4,
        stock_quantity = $5,
        category_id = $6
      WHERE id = $7
      RETURNING *
      `,
      [name, description, price, image_url, stock_quantity, category_id, id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM products WHERE id = $1", [id]);

    res.json({
      success: true,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});
