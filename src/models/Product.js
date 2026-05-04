const db = require('../config/db');
const BaseModel = require('./BaseModel');

class Product extends BaseModel {
  constructor(id = null, name = null, price = null, created_at = null) {
    super();
    this.id = id;
    this.name = name;
    this.price = price;
    this.created_at = created_at;
  }

  static async get(id) {
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
    if (rows.length === 0) return null;

    const { id: productId, name, price, created_at } = rows[0];
    return new Product(productId, name, Number(price), created_at);
  }

  static async find() {
    const [rows] = await db.execute('SELECT * FROM products ORDER BY id DESC');
    return rows.map(({ id, name, price, created_at }) => new Product(id, name, Number(price), created_at));
  }

  static async create(productData) {
    const { name, price } = productData;

    const [result] = await db.execute(
      'INSERT INTO products (name, price) VALUES (?, ?)',
      [name, price]
    );

    return new Product(result.insertId, name, Number(price), new Date());
  }

  static async update(id, productData) {
    const { name, price } = productData;

    const [result] = await db.execute(
      'UPDATE products SET name = ?, price = ? WHERE id = ?',
      [name, price, id]
    );

    if (result.affectedRows === 0) return null;
    return await Product.get(id);
  }

  static async delete(id) {
    const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Product;
