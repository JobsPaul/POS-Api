import type { Request, Response } from 'express';
import type { Product } from '../models/product.model';
import { ApiResponse } from '../utils/response.util';

// Mock data (replace with real DB later)
const products: Product[] = [
    { id: 1, name: 'Coffee', price: 45, category: 'Drink', stock: 100 },
    { id: 2, name: 'Tea', price: 35, category: 'Drink', stock: 80 },
    { id: 3, name: 'Sandwich', price: 60, category: 'Food', stock: 30 },
];

// GET /api/products
export const getAllProducts = (_req: Request, res: Response): void => {
    ApiResponse.success(res, 'Products retrieved successfully', {
        products,
        total: products.length,
    });
};

// GET /api/products/:id
export const getProductById = (req: Request<{ id: string }>, res: Response): void => {
    const id = parseInt(req.params.id, 10);
    const product = products.find((p) => p.id === id);

    if (!product) {
        ApiResponse.error(res, `Product with id ${id} not found`, null, 404);
        return;
    }

    ApiResponse.success(res, 'Product retrieved successfully', product);
};
