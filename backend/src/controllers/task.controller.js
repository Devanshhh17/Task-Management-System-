const prisma = require('../config/db');
const ApiResponse = require('../utils/ApiResponse');

// POST /api/v1/tasks - Create a new task
const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        status: status || 'TODO',
        userId: req.user.id,
      },
    });

    return ApiResponse.success(res, 'Task created successfully', task, 201);
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/tasks - Get tasks (own for USER, all for ADMIN)
const getTasks = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build where clause
    const where = {};

    // Users can only see their own tasks
    if (req.user.role !== 'ADMIN') {
      where.userId = req.user.id;
    }

    // Filter by status
    if (status && ['TODO', 'IN_PROGRESS', 'COMPLETED'].includes(status)) {
      where.status = status;
    }

    // Search by title
    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    // Get tasks with pagination
    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { createdAt: 'desc' },
        skip,
        take: parseInt(limit),
      }),
      prisma.task.count({ where }),
    ]);

    return ApiResponse.success(res, 'Tasks fetched successfully', {
      tasks,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/tasks/:id - Get a single task
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({
      where: { id: parseInt(id) },
      include: { user: { select: { id: true, name: true, email: true } } },
    });

    if (!task) {
      return ApiResponse.error(res, 'Task not found', 404);
    }

    // Users can only view their own tasks
    if (req.user.role !== 'ADMIN' && task.userId !== req.user.id) {
      return ApiResponse.error(res, 'Access denied', 403);
    }

    return ApiResponse.success(res, 'Task fetched successfully', task);
  } catch (error) {
    next(error);
  }
};

// PUT /api/v1/tasks/:id - Update a task
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Check if task exists
    const existingTask = await prisma.task.findUnique({ where: { id: parseInt(id) } });

    if (!existingTask) {
      return ApiResponse.error(res, 'Task not found', 404);
    }

    // Users can only update their own tasks
    if (req.user.role !== 'ADMIN' && existingTask.userId !== req.user.id) {
      return ApiResponse.error(res, 'Access denied', 403);
    }

    const task = await prisma.task.update({
      where: { id: parseInt(id) },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status }),
      },
    });

    return ApiResponse.success(res, 'Task updated successfully', task);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/v1/tasks/:id - Delete a task
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const existingTask = await prisma.task.findUnique({ where: { id: parseInt(id) } });

    if (!existingTask) {
      return ApiResponse.error(res, 'Task not found', 404);
    }

    // Users can only delete their own tasks
    if (req.user.role !== 'ADMIN' && existingTask.userId !== req.user.id) {
      return ApiResponse.error(res, 'Access denied', 403);
    }

    await prisma.task.delete({ where: { id: parseInt(id) } });

    return ApiResponse.success(res, 'Task deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
