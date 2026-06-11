const prisma = require('../config/db');
const ApiResponse = require('../utils/ApiResponse');

// GET /api/v1/admin/users - Get all users
const getUsers = async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { tasks: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return ApiResponse.success(res, 'Users fetched successfully', users);
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/admin/tasks - Get all tasks
const getAllTasks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { createdAt: 'desc' },
        skip,
        take: parseInt(limit),
      }),
      prisma.task.count(),
    ]);

    return ApiResponse.success(res, 'All tasks fetched successfully', {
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

// GET /api/v1/admin/stats - Get dashboard stats
const getStats = async (req, res, next) => {
  try {
    const [totalUsers, totalTasks, completedTasks, todoTasks, inProgressTasks] = await Promise.all([
      prisma.user.count(),
      prisma.task.count(),
      prisma.task.count({ where: { status: 'COMPLETED' } }),
      prisma.task.count({ where: { status: 'TODO' } }),
      prisma.task.count({ where: { status: 'IN_PROGRESS' } }),
    ]);

    return ApiResponse.success(res, 'Stats fetched successfully', {
      totalUsers,
      totalTasks,
      completedTasks,
      pendingTasks: todoTasks + inProgressTasks,
      todoTasks,
      inProgressTasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getAllTasks, getStats };
