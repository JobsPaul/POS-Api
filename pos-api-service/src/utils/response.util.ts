import { Response } from 'express';

/**
 * Standard API Response Utility Class
 * Used to format all JSON responses consistently across the application.
 */
export class ApiResponse {
    /**
     * Send a standard success response
     * 
     * @param res Express Response object
     * @param message Success message
     * @param data Optional payload data
     * @param statusCode HTTP Status Code (default: 200)
     */
    static success<T>(res: Response, message: string, data?: T, statusCode: number = 200): void {
        res.status(statusCode).json({
            success: true,
            message,
            data
        });
    }

    /**
     * Send a standard error response
     * 
     * @param res Express Response object
     * @param message Error message
     * @param error Optional detailed error object/string
     * @param statusCode HTTP Status Code (default: 500)
     */
    static error(res: Response, message: string, error?: any, statusCode: number = 500): void {
        res.status(statusCode).json({
            success: false,
            message,
            error
        });
    }
}
