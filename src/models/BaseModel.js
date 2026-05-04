class BaseModel {
  constructor() {
    if (new.target === BaseModel) {
      throw new Error('BaseModel is abstract and cannot be instantiated directly');
    }
  }

  static _abstract(methodName) {
    throw new Error(`${this.name}.${methodName}() must be implemented`);
  }

  // Abstract CRUD-ish methods: get/create/update/delete/find
  static async get(_id) {
    return this._abstract('get');
  }

  static async find(_query = {}) {
    return this._abstract('find');
  }

  static async create(_data) {
    return this._abstract('create');
  }

  static async update(_id, _data) {
    return this._abstract('update');
  }

  static async delete(_id) {
    return this._abstract('delete');
  }
}

module.exports = BaseModel;
