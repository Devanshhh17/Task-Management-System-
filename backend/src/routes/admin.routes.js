const express = require('express');
const router = express.Router();
const { getUsers, getAllTasks, getStats } = require('../controllers/admin.controller');
const { authenticate, authorizeRole } = require('../middleware/auth');

// All admin routes require authentication + ADMIN role
router.use(authenticate);
router.use(authorizeRole('ADMIN'));

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin-only endpoints
 */

/**
 * @swagger
 * /api/v1/admin/users:
 *   get:
 *     summary: Get all users (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users fetched successfully
 *       403:
 *         description: Access denied
 */
router.get('/users', getUsers);

/**
 * @swagger
 * /api/v1/admin/tasks:
 *   get:
 *     summary: Get all tasks (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Tasks fetched successfully
 *       403:
 *         description: Access denied
 */
router.get('/tasks', getAllTasks);

/**
 * @swagger
 * /api/v1/admin/stats:
 *   get:
 *     summary: Get dashboard statistics (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Stats fetched successfully
 *       403:
 *         description: Access denied
 */
router.get('/stats', getStats);

module.exports = router;
