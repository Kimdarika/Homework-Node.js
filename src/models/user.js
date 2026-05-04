const db = require('../config/db');
const BaseModel = require('./BaseModel');

class User extends BaseModel {
  constructor(id = null, name = null, created_at = null) {
    super();
    this.id = id;
    this.name = name;
    this.created_at = created_at;
  }

  static async get(id) {
    const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
    if (rows.length === 0) return null;

    const { id: userId, name, created_at } = rows[0];
    return new User(userId, name, created_at);
  }

  static async find() {
    const [rows] = await db.execute('SELECT * FROM users ORDER BY id DESC');
    return rows.map(({ id, name, created_at }) => new User(id, name, created_at));
  }

  static async create(userData) {
    const { name } = userData;

    const [result] = await db.execute(
      'INSERT INTO users (name) VALUES (?)',
      [name]
    );

    return new User(result.insertId, name, new Date());
  }

  static async update(id, userData) {
    const { name } = userData;

    const [result] = await db.execute(
      'UPDATE users SET name = ? WHERE id = ?',
      [name, id]
    );

    if (result.affectedRows === 0) return null;
    return await User.get(id);
  }

  static async delete(id) {
    const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Aliases kept to match older controller code patterns
  static async findAll() {
    return await User.find();
  }

  static async findById(id) {
    return await User.get(id);
  }
}

module.exports = User;
