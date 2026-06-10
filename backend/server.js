import express from "express";
import cors from "cors";
import pg from "pg";
import bcrypt from "bcryptjs";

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

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        username,
        email,
        role,
        created_at
      FROM users
      ORDER BY id
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.put("/users/:id/role", async (req, res) => {
  try {
    const { id } = req.params;

    const { role } = req.body;

    const result = await pool.query(
      `
      UPDATE users
      SET role = $1
      WHERE id = $2
      RETURNING *
      `,
      [role, id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await pool.query("SELECT role FROM users WHERE id = $1", [id]);

    if (user.rows.length > 0 && user.rows[0].role === "admin") {
      return res.status(403).json({
        error: "Неможливо видалити адміністратора",
      });
    }

    await pool.query("DELETE FROM users WHERE id = $1", [id]);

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

app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `
      INSERT INTO users
      (
        username,
        email,
        password_hash
      )
      VALUES
      (
        $1,
        $2,
        $3
      )
      RETURNING id, username, email, role
      `,
      [username, email, hashedPassword],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      `
      SELECT *
      FROM users
      WHERE email = $1
      `,
      [email],
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        error: "Користувача не знайдено",
      });
    }

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({
        error: "Невірний пароль",
      });
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.post("/orders", async (req, res) => {
  try {
    const {
      userId,
      items,
      totalPrice,

      firstName,
      lastName,
      phone,
      city,
      address,
      comment,
    } = req.body;

    const orderResult = await pool.query(
      `
      INSERT INTO orders
      (
        user_id,
        total_price,
        first_name,
        last_name,
        phone,
        city,
        address,
        comment
      )
      VALUES
      (
        $1,$2,$3,$4,$5,$6,$7,$8
      )
      RETURNING *
      `,
      [userId, totalPrice, firstName, lastName, phone, city, address, comment],
    );

    const order = orderResult.rows[0];

    for (const item of items) {
      await pool.query(
        `
        INSERT INTO order_items
        (
          order_id,
          product_id,
          quantity,
          price
        )
        VALUES
        (
          $1,$2,$3,$4
        )
        `,
        [order.id, item.id, item.quantity, item.price],
      );
    }

    res.json(order);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/orders/user/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM orders
      WHERE user_id = $1
      ORDER BY created_at DESC
      `,
      [id],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT
        oi.quantity,
        oi.price,

        p.id,
        p.name,
        p.image_url

      FROM order_items oi

      JOIN products p
      ON oi.product_id = p.id

      WHERE oi.order_id = $1
      `,
      [id],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/orders", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        orders.*,
        users.email

      FROM orders

      LEFT JOIN users
      ON orders.user_id = users.id

      ORDER BY orders.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.put("/orders/:id/status", async (req, res) => {
  try {
    const { id } = req.params;

    const { status } = req.body;

    const result = await pool.query(
      `
      UPDATE orders

      SET status = $1

      WHERE id = $2

      RETURNING *
      `,
      [status, id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/categories", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories ORDER BY name");

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});
