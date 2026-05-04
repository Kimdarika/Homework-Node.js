const Product = require('../models/Product');
const BaseController = require('./BaseController');

class ProductController extends BaseController {
  async getAllProducts(req, res) {
    try {
      const products = await Product.find();
      return this.successResponse(res, 'Products retrieved successfully', { count: products.length, data: products }, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error fetching products: ' + error.message, 500);
    }
  }

  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        return this.successResponse(res, 'Product not found', null, 200);
      }
      const product = await Product.get(numericId);

      if (!product) {
        return this.successResponse(res, 'Product not found', null, 200);
      }

      return this.successResponse(res, 'Product retrieved successfully', product, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error fetching product: ' + error.message, 500);
    }
  }

  async createProduct(req, res) {
    try {
      const { name, price } = req.body;

      if (!name || name.trim() === '') {
        return this.successResponse(res, 'Name is required', null, 200);
      }
      const numericPrice = Number(price);
      if (!Number.isFinite(numericPrice) || numericPrice < 0) {
        return this.successResponse(res, 'Valid price is required', null, 200);
      }

      const product = await Product.create({ name: name.trim(), price: numericPrice });
      return this.successResponse(res, 'Product created successfully', product, 201);
    } catch (error) {
      return this.errorResponse(res, 'Error creating product: ' + error.message, 500);
    }
  }

  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const { name, price } = req.body;
      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        return this.successResponse(res, 'Product not found', null, 200);
      }

      if (!name || name.trim() === '') {
        return this.successResponse(res, 'Name is required', null, 200);
      }
      const numericPrice = Number(price);
      if (!Number.isFinite(numericPrice) || numericPrice < 0) {
        return this.successResponse(res, 'Valid price is required', null, 200);
      }

      const updatedProduct = await Product.update(numericId, { name: name.trim(), price: numericPrice });

      if (!updatedProduct) {
        return this.successResponse(res, 'Product not found', null, 200);
      }

      return this.successResponse(res, 'Product updated successfully', updatedProduct, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error updating product: ' + error.message, 500);
    }
  }

  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        return this.successResponse(res, 'Product not found (already deleted)', null, 200);
      }
      const deleted = await Product.delete(numericId);

      if (!deleted) {
        // Keep DELETE idempotent: deleting a non-existing resource is still a success.
        return this.successResponse(res, 'Product not found (already deleted)', null, 200);
      }

      // Verify it is really gone from DB
      const stillExists = await Product.get(numericId);
      if (stillExists) {
        return this.errorResponse(res, 'Delete failed (record still exists)', 500);
      }

      return this.successResponse(res, 'Product deleted successfully', { id: numericId, deleted: true }, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error deleting product: ' + error.message, 500);
    }
  }
}

module.exports = ProductController;
