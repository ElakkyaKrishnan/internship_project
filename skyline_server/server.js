const bcrypt = require('bcrypt');

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'skyline_db'
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log('MySQL Connected');
  }
});

// ================= IMAGE UPLOAD =================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  }

});

const upload = multer({ storage });

app.use('/uploads', express.static('uploads'));

// ================= PRODUCTS =================

app.post(
  '/products',
  upload.array('images', 10),
  (req, res) => {

    const {
      name,
      description,
      price,
      specs,
      user_id,
      role,
      stocks
    } = req.body;
    console.log(req.body);

    // BLOCK NORMAL USERS

    const allowedRoles = [
      'vendor',
      'admin',
      'super_admin'
    ];

    if (!allowedRoles.includes(role)) {

      return res.status(403).json({
        message: 'Access denied'
      });

    }


    const imagePaths =
      req.files && req.files.length > 0
        ? req.files.map(
          file => `uploads/${file.filename}`
        )
        : ['uploads/default-product.jpg'];

    // CHECK DUPLICATE PRODUCT

    const checkSql =
      'SELECT * FROM products WHERE name = ?';

    db.query(
      checkSql,
      [name],
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        // PRODUCT ALREADY EXISTS

        if (result.length > 0) {

          return res.status(400).json({
            message: 'Product already exists'
          });

        }

        // INSERT PRODUCT

        const sql = `
          INSERT INTO products
          (name, description, image, price, specs, user_id,stocks)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
          sql,
          [
            name,
            description,
            JSON.stringify(imagePaths),
            price,
            specs,
            user_id,
            stocks
          ],
          (err, result) => {

            if (err) {
              return res.status(500).json(err);
            }

            return res.json({
              message: 'Product added successfully'
            });

          }
        );

      }
    );

  }
);

app.get('/products/:id', (req, res) => {

  const sql =
    'SELECT * FROM products WHERE id = ?';

  db.query(
    sql,
    [req.params.id],
    (err, result) => {

      if (err) {

        return res.status(500).json(err);

      }

      // PRODUCT NOT FOUND

      if (result.length === 0) {

        return res.status(404).json({
          message: 'Product not found'
        });

      }

      const product = result[0];

      try {

        product.images = JSON.parse(
          product.image || '[]'
        );

      } catch {

        product.images = [
          'uploads/default-product.jpg'
        ];

      }

      res.json(product);

    }
  );

});
// ================= REGISTER =================

app.post('/register', async (req, res) => {
  const { username, password, role } = req.body;

  const checkSql = 'SELECT * FROM users WHERE username = ?';

  db.query(checkSql, [username], async (err, result) => {
    if (result.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO users (username, password, role)
      VALUES (?, ?, ?)
    `;

    db.query(sql,
      [username, hashedPassword, role || 'user'],
      (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: 'Registration successful' });
      }
    );
  });
});

// ================= LOGIN =================

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const sql = 'SELECT * FROM users WHERE username = ?';

  db.query(sql, [username], async (err, result) => {
    if (result.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const user = result[0];

    if (user.is_blocked) {
      return res.status(403).json({ message: 'Account blocked' });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    user.cart = JSON.parse(user.cart || '[]');
    user.wishlist = JSON.parse(user.wishlist || '[]');

    res.json({ user });
  });
});
// ================= PROFILE =================

app.get('/profile/:id', (req, res) => {

  const userSql = 'SELECT id, username, role FROM users WHERE id = ?';

  db.query(userSql, [req.params.id], (err, userResult) => {

    const user = userResult[0];

    let productSql;
    let values = [];

    if (['admin', 'super_admin'].includes(user.role)) {
      productSql = `
        SELECT products.*, users.username
        FROM products
        JOIN users ON products.user_id = users.id
      `;
    } else {
      productSql = 'SELECT * FROM products WHERE user_id = ?';
      values = [req.params.id];
    }

    db.query(productSql, values, (err, products) => {

      const formatted = products.map(p => ({
        ...p,
        images: JSON.parse(p.image || '[]')
      }));

      res.json({ user, products: formatted });

    });

  });

});

app.put(
  '/products/:id',
  upload.array('images', 10),
  (req, res) => {

    const {
      name,
      price,
      description,
      specs,
      stocks
    } = req.body;

    let imageData = null;

    if (
      req.files &&
      req.files.length > 0
    ) {

      imageData = JSON.stringify(

        req.files.map(
          file => `uploads/${file.filename}`
        )

      );

    }

    let sql = `
      UPDATE products
      SET
      name=?,
      price=?,
      description=?,
      specs=?,
      stocks =?
    `;

    let values = [
      name,
      price,
      description,
      specs,
      stocks
    ];

    if (imageData) {

      sql += `, image=?`;
      values.push(imageData);

    }

    sql += ` WHERE id=?`;

    values.push(req.params.id);

    db.query(
      sql,
      values,
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: 'Product updated'
        });

      }
    );

  }
);
// ================= UPDATE CART =================

app.put('/users/:id/cart', (req, res) => {

  const { cart } = req.body;

  const sql = 'UPDATE users SET cart = ? WHERE id = ?';

  db.query(
    sql,
    [JSON.stringify(cart), req.params.id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: 'Cart updated'
      });

    }
  );

});



// ================= UPDATE WISHLIST =================

app.put('/users/:id/wishlist', (req, res) => {

  const { wishlist } = req.body;

  const sql =
    'UPDATE users SET wishlist = ? WHERE id = ?';

  db.query(
    sql,
    [JSON.stringify(wishlist), req.params.id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: 'Wishlist updated'
      });

    }
  );

});

// ================= ADD PRODUCT =================
app.get('/products', (req, res) => {

  const {
    role,
    user_id
  } = req.query;

  let sql = '';
  let values = [];

  // ADMIN / SUPER ADMIN
  if (
    role === 'admin' ||
    role === 'super_admin'
  ) {

    sql = 'SELECT * FROM products';

  }

  // VENDOR
  else if (role === 'vendor') {

    sql = `
      SELECT *
      FROM products
      WHERE user_id = ?
    `;

    values = [user_id];

  }

  // NORMAL USER
  else {

    sql = 'SELECT * FROM products';

  }

  db.query(sql, values, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    const updatedProducts = result.map(product => ({

      ...product,

      images: (() => {

        try {

          return JSON.parse(
            product.image || '[]'
          );

        } catch {

          return [
            'uploads/default-product.jpg'
          ];

        }

      })()

    }));

    res.json(updatedProducts);

  });

});

// ================= DELETE PRODUCT =================


app.delete('/products/:id', (req, res) => {

  const sql =
    'DELETE FROM products WHERE id = ?';

  db.query(
    sql,
    [req.params.id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: 'Product deleted successfully'
      });

    }
  );

});

// ================= ADMIN USER ACCESS =================


app.get('/users', (req, res) => {

  const role = req.query.role;

  let sql = `
    SELECT id, username, role, is_blocked
    FROM users
  `;

  // ADMIN CANNOT SEE SUPER ADMIN

  if (role === 'admin') {

    sql += `
      WHERE role != 'super_admin'
    `;

  }

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

app.put('/users/:id/block', (req, res) => {
  const { is_blocked } = req.body;

  const sql = 'UPDATE users SET is_blocked = ? WHERE id = ?';

  db.query(sql, [is_blocked, req.params.id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: 'User status updated' });
  });
});


app.delete('/users/:id', (req, res) => {

  db.query('DELETE FROM products WHERE user_id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json(err);

    db.query('DELETE FROM users WHERE id = ?', [req.params.id], (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: 'User deleted' });
    });
  });

});

//CHANGE PASSWORD OF USER
app.put('/users/:id', async (req, res) => {

  const {
    username,
    password,
    role,
    currentUser
  } = req.body;

  // BLOCK ROLE CHANGE FOR NON SUPER ADMIN

  if (
    role &&
    currentUser.role !== 'super_admin'
  ) {

    return res.status(403).json({
      message: 'Only super admin can change roles'
    });

  }

  let sql = `UPDATE users SET username = ?`;
  let values = [username];

  // ONLY SUPER ADMIN CAN UPDATE ROLE

  if (currentUser.role === 'super_admin') {

    sql += `, role = ?`;
    values.push(role);

  }

  // PASSWORD UPDATE

  if (password && password.trim() !== '') {

    const hashedPassword =
      await bcrypt.hash(password, 10);

    sql += `, password = ?`;

    values.push(hashedPassword);

  }

  sql += ` WHERE id = ?`;

  values.push(req.params.id);

  db.query(sql, values, (err) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: 'User updated'
    });

  });

});

app.get('/users/:id', (req, res) => {

  const sql = `
    SELECT id, username, cart, wishlist
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {

    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = result[0];

    // parse cart safely
    try {
      user.cart = JSON.parse(user.cart || "[]");
    } catch {
      user.cart = [];
    }

    try {
      user.wishlist = JSON.parse(user.wishlist || "[]");
    } catch {
      user.wishlist = [];
    }

    res.json(user);
  });
});

//add new user


app.post('/admin/add-user', async (req, res) => {

  const {
    username,
    password,
    is_admin
  } = req.body;

  try {

    const checkSql =
      'SELECT * FROM users WHERE username = ?';

    db.query(
      checkSql,
      [username],
      async (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        if (result.length > 0) {

          return res.status(400).json({
            message: 'Username already exists'
          });

        }

        const hashedPassword =
          await bcrypt.hash(password, 10);

        const sql = `
          INSERT INTO users
          (
            username,
            password,
            is_admin
          )
          VALUES (?, ?, ?)
        `;

        db.query(
          sql,
          [
            username,
            hashedPassword,
            is_admin ? 1 : 0
          ],
          (err, result) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message: 'User created successfully'
            });

          }
        );

      }
    );

  } catch (err) {

    res.status(500).json(err);

  }

});


// ================= UPDATE ROLE =================
app.put('/users/:id/role', (req, res) => {

  const { role } = req.body;

  const sql = `
    UPDATE users
    SET role = ?
    WHERE id = ?
  `;

  db.query(sql, [role, req.params.id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: 'Role updated successfully'
    });

  });

});

// ================= ADD RATING =================

app.post('/ratings', (req, res) => {

  const {
    product_id,
    user_id,
    rating
  } = req.body;

  // CHECK IF USER ALREADY RATED

  const checkSql = `
    SELECT *
    FROM ratings
    WHERE product_id = ?
    AND user_id = ?
  `;

  db.query(
    checkSql,
    [product_id, user_id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      // UPDATE EXISTING RATING

      if (result.length > 0) {

        const updateSql = `
          UPDATE ratings
          SET rating = ?
          WHERE product_id = ?
          AND user_id = ?
        `;

        db.query(
          updateSql,
          [rating, product_id, user_id],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message: 'Rating updated'
            });

          }
        );

      } else {

        // ADD NEW RATING

        const insertSql = `
          INSERT INTO ratings
          (
            product_id,
            user_id,
            rating
          )
          VALUES (?, ?, ?)
        `;

        db.query(
          insertSql,
          [product_id, user_id, rating],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message: 'Rating added'
            });

          }
        );

      }

    }
  );

});

// ================= GET PRODUCT RATINGS =================

app.get('/ratings/:productId', (req, res) => {

  const productId = req.params.productId;

  const statsSql = `
    SELECT
      AVG(rating) AS averageRating,
      COUNT(*) AS totalRatings,
      SUM(rating = 5) AS fiveStar,
      SUM(rating = 4) AS fourStar,
      SUM(rating = 3) AS threeStar,
      SUM(rating = 2) AS twoStar,
      SUM(rating = 1) AS oneStar
    FROM ratings
    WHERE product_id = ?
  `;

  db.query(statsSql, [productId], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    const data = result[0];

    res.json({

      averageRating:
        Number(data.averageRating || 0),

      totalRatings:
        Number(data.totalRatings || 0),

      breakdown: {

        5: Number(data.fiveStar || 0),
        4: Number(data.fourStar || 0),
        3: Number(data.threeStar || 0),
        2: Number(data.twoStar || 0),
        1: Number(data.oneStar || 0)

      }

    });

  });

});

// ================= GET AND POST REVIEWS =================

app.post(
  '/reviews',
  upload.single('image'),
  (req, res) => {

    const {
      product_id,
      user_id,
      username,
      review
    } = req.body;

    const image = req.file
      ? `uploads/${req.file.filename}`
      : null;

    const sql = `
  INSERT INTO reviews
  (
    product_id,
    user_id,
    username,
    review,
    image
  )
  VALUES (?, ?, ?, ?, ?)
`;

    db.query(
      sql,
      [
        product_id,
        user_id,
        username,
        review,
        image
      ],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: 'Review added'
        });

      }
    );

  });

app.get('/reviews/:productId', (req, res) => {

  const sql = `
    SELECT *
    FROM reviews
    WHERE product_id = ?
    ORDER BY created_at DESC
  `;

  db.query(
    sql,
    [req.params.productId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

});

// ================= SHIPMENT SERVICES =================
app.post('/buy-now', (req, res) => {

  const {
    product_id,
    product_name,
    buyer_id,
    buyer_name,
    vendor_id,
    quantity,
    total_price,
    purchased_coupon_id
  } = req.body;

  // CHECK STOCK

  const stockSql = `
    SELECT stocks
    FROM products
    WHERE id = ?
  `;

  db.query(
    stockSql,
    [product_id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: 'Product not found'
        });

      }

      const currentStock = result[0].stocks;

      // OUT OF STOCK

      if (currentStock <= 0) {

        return res.status(400).json({
          message: 'Product out of stock'
        });

      }

      // NOT ENOUGH STOCK

      if (quantity > currentStock) {

        return res.status(400).json({
          message: `Only ${currentStock} items left`
        });

      }

      // CREATE SHIPMENT ONLY
      // STOCK WILL REDUCE AFTER ACCEPT

      const shipmentSql = `
        INSERT INTO shipments
        (
          product_id,
          product_name,
          buyer_id,
          buyer_name,
          vendor_id,
          quantity,
          total_price,
          status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.query(
        shipmentSql,
        [
          product_id,
          product_name,
          buyer_id,
          buyer_name,
          vendor_id,
          quantity,
          total_price,
          'Pending'
        ],
        (err) => {

          if (err) {
            return res.status(500).json(err);
          }

          if (purchased_coupon_id) {

            const usedSql = `
  UPDATE purchased_coupons
  SET
    is_used = TRUE,
    status = 'Used'
  WHERE id = ?
`;
            db.query(
              usedSql,
              [purchased_coupon_id],
              (couponErr) => {

                if (couponErr) {
                  console.log(couponErr);
                }

              }
            );

          }

          res.json({
            message: 'Order placed successfully'
          });

        }
      );

    }
  );

});

app.get('/shipments/user/:id', (req, res) => {

  const sql = `
    SELECT *
    FROM shipments
    WHERE buyer_id = ?
    ORDER BY id DESC
  `;

  db.query(
    sql,
    [req.params.id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

});

app.get('/shipments/vendor/:id', (req, res) => {

  const role = req.query.role;

  let sql;

  let values = [];

  if (
    role === 'admin' ||
    role === 'super_admin'
  ) {

    sql = `
      SELECT *
      FROM shipments
      ORDER BY id DESC
    `;

  } else {

    sql = `
      SELECT *
      FROM shipments
      WHERE vendor_id = ?
      ORDER BY id DESC
    `;

    values = [req.params.id];

  }

  db.query(sql, values, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

// ================= UPDATE SHIPMENT STATUS =================

function createLowStockNotification(productId) {

  const productSql = `
    SELECT products.*, users.id AS vendor_id
    FROM products
    JOIN users ON products.user_id = users.id
    WHERE products.id = ?
  `;

  db.query(productSql, [productId], (err, result) => {

    if (err || result.length === 0) {
      return;
    }

    const product = result[0];

    // ONLY IF STOCK LESS THAN 5

    if (product.stocks >= 5) {
      return;
    }

    // CHECK EXISTING UNREAD NOTIFICATION

    const checkSql = `
      SELECT *
      FROM notifications
      WHERE product_id = ?
      AND type = 'low_stock'
      AND is_read = FALSE
    `;

    db.query(checkSql, [productId], (err, existing) => {

      if (existing.length > 0) {
        return;
      }

      const message = `
        ${product.name} stock is low.
        Remaining stock: ${product.stocks}
      `;

      // GET ADMINS + SUPER ADMINS

      const adminSql = `
        SELECT id
        FROM users
        WHERE role IN ('admin', 'super_admin')
      `;

      db.query(adminSql, (err, admins) => {

        const usersToNotify = [
          ...admins.map(a => a.id),
          product.vendor_id
        ];

        usersToNotify.forEach(userId => {

          const insertSql = `
            INSERT INTO notifications
            (
              user_id,
              product_id,
              message,
              type
            )
            VALUES (?, ?, ?, ?)
          `;

          db.query(
            insertSql,
            [
              userId,
              productId,
              message,
              'low_stock'
            ]
          );

        });

      });

    });

  });

}

app.put('/shipments/:id', (req, res) => {

  const { status } = req.body;

  const shipmentSql = `
    SELECT *
    FROM shipments
    WHERE id = ?
  `;

  db.query(
    shipmentSql,
    [req.params.id],
    (err, shipmentResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (shipmentResult.length === 0) {

        return res.status(404).json({
          message: 'Shipment not found'
        });

      }

      const shipment = shipmentResult[0];

      const oldStatus = shipment.status;

      // ================= ACCEPT ORDER =================

      if (
        oldStatus !== 'Accepted' &&
        status === 'Accepted'
      ) {

        const reduceStockSql = `
    UPDATE products
    SET stocks = stocks - ?
    WHERE id = ?
    AND stocks >= ?
  `;

        db.query(
          reduceStockSql,
          [
            shipment.quantity,
            shipment.product_id,
            shipment.quantity
          ],
          (err, result) => {

            if (err) {
              return res.status(500).json(err);
            }

            if (result.affectedRows === 0) {

              return res.status(400).json({
                message: 'Not enough stock'
              });

            }

            // GET UPDATED PRODUCT

            const productSql = `
        SELECT *
        FROM products
        WHERE id = ?
      `;

            db.query(
              productSql,
              [shipment.product_id],
              (err2, productResult) => {

                if (err2) {
                  return res.status(500).json(err2);
                }

                const product = productResult[0];

                console.log("UPDATED STOCK:", product.stocks);

                // ONLY IF STOCK BELOW 5

                if (product.stocks < 5) {

                  const message = `
${product.name} stock is low.
Remaining stock: ${product.stocks}
`;

                  // GET ADMINS + SUPER ADMINS

                  const adminSql = `
              SELECT id
              FROM users
              WHERE role IN ('admin', 'super_admin')
            `;

                  db.query(
                    adminSql,
                    (err3, admins) => {

                      if (err3) {
                        return res.status(500).json(err3);
                      }

                      // ADD VENDOR ALSO

                      const usersToNotify = [
                        ...admins.map(a => a.id),
                        product.user_id
                      ];

                      usersToNotify.forEach(userId => {

                        const insertSql = `
                    INSERT INTO notifications
                    (
                      user_id,
                      product_id,
                      message,
                      type
                    )
                    VALUES (?, ?, ?, ?)
                  `;

                        db.query(
                          insertSql,
                          [
                            userId,
                            product.id,
                            message,
                            'low_stock'
                          ],
                          (err4) => {

                            if (err4) {
                              console.log(err4);
                            } else {
                              console.log(
                                "Notification inserted for user:",
                                userId
                              );
                            }

                          }
                        );

                      });

                      updateShipmentStatus();

                    }
                  );

                } else {

                  updateShipmentStatus();

                }

              }
            );

          }
        );

      }
      // ================= REJECT / OTHER STATUS =================

else {

  updateShipmentStatus();

}

      if (shipment.coupon_id) {

        const couponSql = `
    UPDATE purchased_coupons
    SET
      is_used = TRUE,
      status = 'Used'
    WHERE id = ?
  `;

        db.query(
          couponSql,
          [shipment.coupon_id],
          (couponErr) => {

            if (couponErr) {
              console.log(couponErr);
            }

          }
        );

      }

      // ================= COMMON FUNCTION =================

      function updateShipmentStatus() {

        const updateSql = `
          UPDATE shipments
          SET status = ?
          WHERE id = ?
        `;

        db.query(
          updateSql,
          [status, req.params.id],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message: 'Shipment updated successfully'
            });

          }
        );

      }

    }
  );

});

// ================= STOCK NOTIFICATION =================


app.get('/notifications/:userId', (req, res) => {

  const sql = `
    SELECT *
    FROM notifications
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.query(
    sql,
    [req.params.userId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

});

app.get(
  '/notifications/unread-count/:userId',
  (req, res) => {

    const sql = `
      SELECT COUNT(*) AS count
      FROM notifications
      WHERE user_id = ?
      AND is_read = FALSE
    `;

    db.query(
      sql,
      [req.params.userId],
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          count: result[0].count
        });

      }
    );

  }
);

app.put(
  '/notifications/read/:userId',
  (req, res) => {

    const sql = `
      UPDATE notifications
      SET is_read = TRUE
      WHERE user_id = ?
    `;

    db.query(
      sql,
      [req.params.userId],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: 'Notifications marked as read'
        });

      }
    );

  }
);

// ================= Coupons =================

function updateExpiredCoupons() {

  const sql = `
    UPDATE purchased_coupons
    SET status = 'Expired'
    WHERE expires_at <= NOW()
    AND is_used = FALSE
    AND status != 'Expired'
  `;

  db.query(sql, (err) => {

    if (err) {
      console.log(err);
    }

  });

}

app.get('/coupons', (req, res) => {

  const sql = `
    SELECT *
    FROM coupons
  `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

// ================= Purchase Coupons =================

app.post('/purchase-coupon', (req, res) => {

  const {
    user_id,
    coupon_id
  } = req.body;

  // GET COUPON

  const couponSql = `
    SELECT *
    FROM coupons
    WHERE id = ?
  `;

  db.query(
    couponSql,
    [coupon_id],
    (err, couponResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (couponResult.length === 0) {

        return res.status(404).json({
          message: 'Coupon not found'
        });

      }

      const coupon = couponResult[0];

      const expiresAt = new Date(
        Date.now() +
        coupon.expiry_minutes * 60 * 1000
      );

      const insertSql = `
        INSERT INTO purchased_coupons
        (
          user_id,
          coupon_id,
          expires_at,
          status
        )
        VALUES (?, ?, ?, ?)
      `;

      db.query(
        insertSql,
        [
          user_id,
          coupon_id,
          expiresAt,
          'Active'
        ],
        (err) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            message:
              'Coupon purchased successfully'
          });

        }
      );

    }
  );

});

// ================= User Coupons =================


app.get('/my-coupons/:userId', (req, res) => {
  updateExpiredCoupons();
  const updateSql = `
    UPDATE purchased_coupons
    SET status = 'Expired'
    WHERE expires_at <= NOW()
    AND is_used = FALSE
  `;

  db.query(updateSql, () => {

    const sql = `
  SELECT
    purchased_coupons.*,

    coupons.title,
    coupons.coupon_type,
    coupons.discount_value,
    coupons.percentage_value,
    coupons.max_discount

  FROM purchased_coupons

  JOIN coupons
  ON purchased_coupons.coupon_id = coupons.id

  WHERE purchased_coupons.user_id = ?

  ORDER BY purchased_coupons.id DESC
`;

    db.query(
      sql,
      [req.params.userId],
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json(result);

      }
    );

  });

});

// ================= Activate Coupons =================

app.get('/active-coupons/:userId', (req, res) => {
  updateExpiredCoupons();
  const sql = `
    SELECT
      purchased_coupons.id AS purchased_id,
      coupons.*

    FROM purchased_coupons

    JOIN coupons
    ON purchased_coupons.coupon_id = coupons.id

    WHERE purchased_coupons.user_id = ?
    AND purchased_coupons.is_used = FALSE
    AND purchased_coupons.expires_at > NOW()
  `;

  db.query(
    sql,
    [req.params.userId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

});

// ================= Checkout =================

app.post("/checkout", async (req, res) => {

  try {

    const {
      userId,
      cart,
      samples,
      coupon
    } = req.body;

    // USER
    const [users] = await db.promise().query(
      "SELECT * FROM users WHERE id = ?",
      [userId]
    );

    const user = users[0];

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // ORDER GROUP
    const orderGroupId =
      "ORDER_" + Date.now();

    // LOOP PRODUCTS
    for (const item of cart) {

      // PRODUCT CHECK
      const [products] =
        await db.promise().query(
          "SELECT * FROM products WHERE id = ?",
          [item.id]
        );

      const product = products[0];

      if (!product) {
        return res.status(400).json({
          message:
            `${item.name} not found`
        });
      }

      // STOCK VALIDATION
      if (
        item.quantity > product.stocks
      ) {

        return res.status(400).json({
          message:
            `${item.name} stock unavailable`
        });

      }

      // INSERT SHIPMENT
      await db.promise().query(
        `
        INSERT INTO shipments
        (
          product_id,
          product_name,
          buyer_id,
          buyer_name,
          vendor_id,
          quantity,
          total_price,
          status,
          order_group_id,
          coupon_id,
          coupon_discount
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          item.id,
          item.name,
          user.id,
          user.username,
          item.vendor_id,
          item.quantity,
          item.price * item.quantity,
          "Pending",
          orderGroupId,
          coupon?.id || null,
          coupon
            ? (
              coupon.discount_value ||
              0
            )
            : 0
        ]
      );


    }

// SAMPLE PRODUCTS
for (const sample of samples || []) {

  await db.promise().query(
    `
    INSERT INTO shipments
    (
      product_id,
      product_name,
      buyer_id,
      buyer_name,
      vendor_id,
      quantity,
      total_price,
      status,
      order_group_id,
      is_sample
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      sample.id,
      sample.name,
      user.id,
      user.username,
      sample.vendor_id || null,
      1,
      sample.sample_price,
      "Pending",
      orderGroupId,
      true
    ]
  );

}

    // CLEAR CART
    await db.promise().query(
      `
      UPDATE users
      SET cart = ?
      WHERE id = ?
      `,
      [
        JSON.stringify([]),
        userId
      ]
    );

    res.json({
      success: true
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Checkout failed"
    });

  }

});

// ================= SAMPLE PRODUCTS =================

// GET SAMPLE PRODUCTS

app.get(
  '/sample-products-admin',
  (req, res) => {

    const sql = `
      SELECT *
      FROM sample_products
      ORDER BY id DESC
    `;

    db.query(sql, (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      const formatted = result.map(item => ({

        ...item,

        images: (() => {

          try {

            return JSON.parse(
              item.image || '[]'
            );

          } catch {

            return [item.image];

          }

        })()

      }));

      res.json(formatted);

    });

  }
);;

// ADD SAMPLE PRODUCT

app.post(
  '/sample-products',
  upload.array('images', 5),
  (req, res) => {

    const {
      name,
      description,
      original_price,
      sample_price,
      stocks
    } = req.body;

    const imagePaths =
      req.files?.map(
        file => `uploads/${file.filename}`
      ) || [];

    const sql = `
      INSERT INTO sample_products
      (
        name,
        description,
        image,
        original_price,
        sample_price,
        stocks
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        name,
        description,
        JSON.stringify(imagePaths),
        original_price,
        sample_price,
        stocks
      ],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: 'Sample product added'
        });

      }
    );

  }
);

// UPDATE SAMPLE PRODUCT

app.put(
  '/sample-products/:id',
  upload.array('images', 5),
  (req, res) => {

    const {
      name,
      description,
      original_price,
      sample_price,
      stocks
    } = req.body;

    let imageData = null;

    if (
      req.files &&
      req.files.length > 0
    ) {

      imageData = JSON.stringify(

        req.files.map(
          file =>
            `uploads/${file.filename}`
        )

      );

    }

    let sql = `
      UPDATE sample_products
      SET
      name = ?,
      description = ?,
      original_price = ?,
      sample_price = ?,
      stocks = ?
    `;

    let values = [
      name,
      description,
      original_price,
      sample_price,
      stocks
    ];

    if (imageData) {

      sql += `, image = ?`;
      values.push(imageData);

    }

    sql += ` WHERE id = ?`;

    values.push(req.params.id);

    db.query(
      sql,
      values,
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message:
            'Sample updated'
        });

      }
    );

  }
);

//BLOCK/UNBLOCK SAMPLE PRODUCTS
app.put(
  '/sample-products/:id/status',
  (req, res) => {

    const { is_active } = req.body;

    const sql = `
      UPDATE sample_products
      SET is_active = ?
      WHERE id = ?
    `;

    db.query(
      sql,
      [is_active, req.params.id],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message:
            'Status updated'
        });

      }
    );

  }
);

// DELETE SAMPLE PRODUCT

app.delete(
  '/sample-products/:id',
  (req, res) => {

    const sql = `
      DELETE FROM sample_products
      WHERE id = ?
    `;

    db.query(
      sql,
      [req.params.id],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: 'Sample deleted'
        });

      }
    );

  }
);

// GET SAMPLE PRODUCTS FOR USERS

app.get('/sample-products', (req, res) => {

  const sql = `
    SELECT *
    FROM sample_products
    WHERE stocks > 0
    AND is_active = TRUE
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    const formatted = result.map(item => ({

      ...item,

      images: (() => {

        try {

          return JSON.parse(
            item.image || '[]'
          );

        } catch {

          return [item.image];

        }

      })()

    }));

    res.json(formatted);

  });

});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});