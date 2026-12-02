const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");

const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "secretKey";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_STATUSES = ["new", "in_progress", "accepted", "rejected", "completed"];

// Каталог товаров для серверного поиска, фильтрации и сортировки (ПР №16) и проверки заказов (ПР №17)
const CATALOG_PRODUCTS = [
  {
    id: 1,
    title: "Сывороточный протеин 100% Gold Whey",
    description: "Высокоочищенная белковая матрица с быстрой кинетикой усвоения для роста сухой мышечной массы.",
    category: "Протеин",
    image: "/img/protein.svg",
    isActive: true,
    year: 2026,
    price: 3190,
    brand: "Optimum Lab",
    serving: "25 г белка / 32 порции"
  },
  {
    id: 2,
    title: "Аминокислотный комплекс BCAA 8:1:1",
    description: "Усиленная дозировка L-лейцина для защиты мышц от разрушения и быстрого восстановления.",
    category: "Аминокислоты",
    image: "/img/bcaa.svg",
    isActive: true,
    year: 2026,
    price: 1890,
    brand: "SportМихэль Pro",
    serving: "7 500 мг BCAA / 40 порций"
  },
  {
    id: 3,
    title: "Креатин Моногидрат UltraPure 300g",
    description: "Микронизированный креатин 200 mesh для взрывной силы, выносливости и роста рабочих весов.",
    category: "Креатин",
    image: "/img/creatine.svg",
    isActive: true,
    year: 2025,
    price: 1390,
    brand: "PurePower",
    serving: "5 000 мг / 60 порций"
  },
  {
    id: 4,
    title: "Мультивитамины Daily Sport Pack",
    description: "Комплекс из 30 микронутриентов и минералов для иммунитета, суставов и стабильного обмена веществ.",
    category: "Витамины",
    image: "/img/vitamins.svg",
    isActive: true,
    year: 2026,
    price: 1650,
    brand: "VitaForce",
    serving: "30 нутриентов / 60 капсул"
  },
  {
    id: 5,
    title: "Изолят сывороточного белка ISO Zero",
    description: "Чистый изолят с минимальным содержанием углеводов и лактозы для периода сушки.",
    category: "Протеин",
    image: "/img/protein.svg",
    isActive: true,
    year: 2025,
    price: 3890,
    brand: "Optimum Lab",
    serving: "27 г белка / 30 порций"
  },
  {
    id: 6,
    title: "Глютамин L-Glutamine Recovery",
    description: "Чистый микронизированный глютамин для поддержки иммунитета и восстановления гликогена.",
    category: "Аминокислоты",
    image: "/img/bcaa.svg",
    isActive: false,
    year: 2024,
    price: 1490,
    brand: "SportМихэль Pro",
    serving: "5 000 мг / 50 порций"
  },
  {
    id: 7,
    title: "Креатин HCL Концентрат",
    description: "Гидрохлорид креатина повышенной растворимости без фазы загрузки и задержки лишней воды.",
    category: "Креатин",
    image: "/img/creatine.svg",
    isActive: true,
    year: 2025,
    price: 1750,
    brand: "PurePower",
    serving: "2 000 мг / 45 порций"
  },
  {
    id: 8,
    title: "Омега-3 Ultra EPA/DHA 1200 мг",
    description: "Концентрированный рыбий жир высокой степени очистки для сердца, сосудов и подвижности суставов.",
    category: "Витамины",
    image: "/img/vitamins.svg",
    isActive: false,
    year: 2023,
    price: 1290,
    brand: "VitaForce",
    serving: "1 200 мг / 90 капсул"
  }
];

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Требуется авторизация" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Недействительный или просроченный токен" });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Доступ разрешён только администратору" });
  }
  next();
}

function validateRequestBody(body) {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const topic = String(body.topic || "").trim();
  const message = String(body.message || "").trim();

  if (name.length < 2) return "Имя должно содержать не менее 2 символов";
  if (!EMAIL_REGEX.test(email)) return "Некорректный формат email";
  if (phone.replace(/\D/g, "").length < 11) return "Введите корректный номер телефона";
  if (!topic) return "Укажите тему обращения";
  if (message.length < 10) return "Текст заявки должен содержать не менее 10 символов";
  return null;
}

// 1. Регистрация (POST /register)
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Заполните все поля (имя, email и пароль)" });
  }
  if (name.trim().length < 2) {
    return res.status(400).json({ message: "Имя должно содержать не менее 2 символов" });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ message: "Некорректный формат email" });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Пароль должен содержать не менее 6 символов" });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [normalizedEmail]);

    if (existing.length > 0) {
      return res.status(400).json({ message: "Пользователь с таким email уже существует" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const role = normalizedEmail === "admin@sportmihel.ru" ? "admin" : "user";

    const [result] = await db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name.trim(), normalizedEmail, hashedPassword, role]
    );

    res.status(201).json({
      message: "Регистрация прошла успешно",
      id: result.insertId,
      role
    });
  } catch (error) {
    console.error("Ошибка при регистрации:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// 2. Вход (POST /login)
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Введите email и пароль" });
  }

  try {
    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email.trim().toLowerCase()]);
    if (users.length === 0) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    const user = users[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Неверный пароль" });
    }

    const role = user.role || "user";
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Авторизация успешна",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role
      }
    });
  } catch (error) {
    console.error("Ошибка при авторизации:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// 3. Пользователи
app.get("/users", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [users] = await db.query("SELECT id, name, email, role, created_at FROM users ORDER BY id DESC");
    res.json(users);
  } catch (error) {
    console.error("Ошибка при получении пользователей:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// 4. REST API заявок (ПР №15)
app.post("/api/requests", async (req, res) => {
  const validationError = validateRequestBody(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const phone = req.body.phone.trim();
  const topic = req.body.topic.trim();
  const message = req.body.message.trim();

  try {
    const [result] = await db.query(
      "INSERT INTO requests (name, email, phone, topic, message, status) VALUES (?, ?, ?, ?, ?, 'new')",
      [name, email, phone, topic, message]
    );

    res.status(201).json({
      message: "Заявка успешно отправлена",
      id: result.insertId,
      status: "new"
    });
  } catch (error) {
    console.error("Ошибка при создании заявки:", error);
    res.status(500).json({ message: "Ошибка сервера при сохранении заявки" });
  }
});

app.get("/api/requests", authenticateToken, requireAdmin, async (req, res) => {
  const { search = "", status = "all" } = req.query;
  const conditions = [];
  const params = [];

  if (status && status !== "all") {
    conditions.push("status = ?");
    params.push(status);
  }

  if (search.trim()) {
    const pattern = `%${search.trim()}%`;
    conditions.push("(name LIKE ? OR email LIKE ? OR phone LIKE ? OR topic LIKE ? OR message LIKE ?)");
    params.push(pattern, pattern, pattern, pattern, pattern);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  try {
    const [rows] = await db.query(
      `SELECT * FROM requests ${whereClause} ORDER BY created_at DESC, id DESC`,
      params
    );
    res.json(rows);
  } catch (error) {
    console.error("Ошибка при получении заявок:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/api/requests/:id", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM requests WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Заявка не найдена" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Ошибка при получении заявки:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.put("/api/requests/:id", authenticateToken, requireAdmin, async (req, res) => {
  const validationError = validateRequestBody(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const phone = req.body.phone.trim();
  const topic = req.body.topic.trim();
  const message = req.body.message.trim();
  const adminComment = req.body.admin_comment ? String(req.body.admin_comment).trim() : null;

  try {
    const [result] = await db.query(
      "UPDATE requests SET name = ?, email = ?, phone = ?, topic = ?, message = ?, admin_comment = ? WHERE id = ?",
      [name, email, phone, topic, message, adminComment, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Заявка не найдена" });
    }
    res.json({ message: "Заявка обновлена" });
  } catch (error) {
    console.error("Ошибка при обновлении заявки:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.patch("/api/requests/:id/status", authenticateToken, requireAdmin, async (req, res) => {
  const { status, admin_comment = null } = req.body;

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ message: "Недопустимый статус заявки" });
  }

  if (status === "rejected" && (!admin_comment || String(admin_comment).trim().length < 3)) {
    return res.status(400).json({ message: "При отклонении заявки укажите причину" });
  }

  try {
    const [result] = await db.query(
      "UPDATE requests SET status = ?, admin_comment = ? WHERE id = ?",
      [status, admin_comment ? String(admin_comment).trim() : null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Заявка не найдена" });
    }
    res.json({ message: "Статус заявки обновлён", status });
  } catch (error) {
    console.error("Ошибка при смене статуса заявки:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.delete("/api/requests/:id", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM requests WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Заявка не найдена" });
    }
    res.json({ message: "Заявка удалена" });
  } catch (error) {
    console.error("Ошибка при удалении заявки:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// 5. API поиска, фильтрации и сортировки товаров (ПР №16)
app.get("/api/products", (req, res) => {
  const {
    search = "",
    category = "Все",
    onlyActive = "false",
    maxPrice = "",
    sort = "year_desc"
  } = req.query;

  let result = CATALOG_PRODUCTS.filter((item) => {
    const matchesCategory = category === "Все" || item.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    const matchesActive = onlyActive !== "true" || item.isActive;
    const parsedMax = Number(maxPrice);
    const matchesPrice = !maxPrice || Number.isNaN(parsedMax) || item.price <= parsedMax;

    return matchesCategory && matchesSearch && matchesActive && matchesPrice;
  });

  result = [...result].sort((a, b) => {
    if (sort === "year_asc") return a.year - b.year;
    if (sort === "price_asc") return a.price - b.price;
    if (sort === "price_desc") return b.price - a.price;
    return b.year - a.year;
  });

  res.json(result);
});

// 6. API заказов и корзины (ПР №17)
app.post("/api/orders", async (req, res) => {
  const { customer_name, customer_phone, customer_email, delivery_address, items } = req.body;

  if (!customer_name || customer_name.trim().length < 2) {
    return res.status(400).json({ message: "Укажите имя получателя (минимум 2 символа)" });
  }
  if (!customer_phone || customer_phone.replace(/\D/g, "").length < 11) {
    return res.status(400).json({ message: "Укажите корректный телефон" });
  }
  if (!customer_email || !EMAIL_REGEX.test(customer_email.trim())) {
    return res.status(400).json({ message: "Укажите корректный email" });
  }
  if (!delivery_address || delivery_address.trim().length < 5) {
    return res.status(400).json({ message: "Укажите адрес доставки (минимум 5 символов)" });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Корзина пуста" });
  }

  let userId = null;
  const authHeader = req.headers.authorization || "";
  if (authHeader.startsWith("Bearer ")) {
    try {
      const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET);
      userId = decoded.id;
    } catch {
      userId = null;
    }
  }

  let totalPrice = 0;
  const normalizedItems = [];

  for (const cartItem of items) {
    const product = CATALOG_PRODUCTS.find((p) => p.id === Number(cartItem.id));
    const qty = Math.max(1, Number(cartItem.quantity) || 1);
    if (!product || !product.isActive) {
      return res.status(400).json({ message: "В корзине есть недоступный товар" });
    }
    totalPrice += product.price * qty;
    normalizedItems.push({
      product_id: product.id,
      product_title: product.title,
      price: product.price,
      quantity: qty
    });
  }

  try {
    const [orderResult] = await db.query(
      "INSERT INTO orders (user_id, customer_name, customer_phone, customer_email, delivery_address, total_price, status) VALUES (?, ?, ?, ?, ?, ?, 'new')",
      [
        userId,
        customer_name.trim(),
        customer_phone.trim(),
        customer_email.trim().toLowerCase(),
        delivery_address.trim(),
        totalPrice
      ]
    );

    const orderId = orderResult.insertId;
    for (const item of normalizedItems) {
      await db.query(
        "INSERT INTO order_items (order_id, product_id, product_title, price, quantity) VALUES (?, ?, ?, ?, ?)",
        [orderId, item.product_id, item.product_title, item.price, item.quantity]
      );
    }

    res.status(201).json({
      message: "Заказ успешно оформлен",
      orderId,
      totalPrice,
      status: "new"
    });
  } catch (error) {
    console.error("Ошибка при оформлении заказа:", error);
    res.status(500).json({ message: "Ошибка сервера при оформлении заказа" });
  }
});

app.get("/api/orders", authenticateToken, async (req, res) => {
  try {
    const isAdmin = req.user.role === "admin";
    const [orders] = isAdmin
      ? await db.query("SELECT * FROM orders ORDER BY created_at DESC, id DESC")
      : await db.query("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC, id DESC", [req.user.id]);

    for (const order of orders) {
      const [orderItems] = await db.query("SELECT * FROM order_items WHERE order_id = ?", [order.id]);
      order.items = orderItems;
    }

    res.json(orders);
  } catch (error) {
    console.error("Ошибка при получении заказов:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер SportМихэль запущен: http://localhost:${PORT}`);
});
