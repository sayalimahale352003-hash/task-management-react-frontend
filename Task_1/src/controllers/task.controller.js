const { dbPromise } = require("../config/db");

const VALID_STATUSES = [
  "pending",
  "in-progress",
  "completed"
];

function validateTaskInput(
  title,
  description,
  status
) {
  if (!title || !title.trim()) {
    return "Title is required";
  }

  if (title.trim().length < 3) {
    return "Title must be at least 3 characters";
  }

  if (title.trim().length > 100) {
    return "Title must not exceed 100 characters";
  }

  if (
    description !== undefined &&
    description !== null
  ) {
    if (typeof description !== "string") {
      return "Description must be a string";
    }

    if (description.length > 500) {
      return "Description must not exceed 500 characters";
    }
  }

  if (
    status !== undefined &&
    !VALID_STATUSES.includes(status)
  ) {
    return "Status must be pending, in-progress, or completed";
  }

  return null;
}

async function createTask(req, res) {
  try {
    const {
      title,
      description = "",
      status = "pending"
    } = req.body;

    const validationError =
      validateTaskInput(
        title,
        description,
        status
      );

    if (validationError) {
      return res.status(400).json({
        message: validationError
      });
    }

    const db = await dbPromise;

    const result = await db.run(
      `
      INSERT INTO tasks
      (title, description, status, user_id)
      VALUES (?, ?, ?, ?)
      `,
      title.trim(),
      description.trim(),
      status,
      req.user.id
    );

    const task = await db.get(
      `
      SELECT *
      FROM tasks
      WHERE id = ? AND user_id = ?
      `,
      result.lastID,
      req.user.id
    );

    return res.status(201).json({
      message: "Task created successfully",
      task
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

async function getTasks(req, res) {
  try {
    const db = await dbPromise;

    const tasks = await db.all(
      `
      SELECT
        id,
        title,
        description,
        status,
        user_id,
        created_at,
        updated_at
      FROM tasks
      WHERE user_id = ?
      ORDER BY id DESC
      `,
      req.user.id
    );

    return res.status(200).json({
      count: tasks.length,
      tasks
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

async function getTaskById(req, res) {
  try {
    const taskId = Number(req.params.id);

    if (
      !Number.isInteger(taskId) ||
      taskId <= 0
    ) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const db = await dbPromise;

    const task = await db.get(
      `
      SELECT *
      FROM tasks
      WHERE id = ? AND user_id = ?
      `,
      taskId,
      req.user.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    return res.status(200).json({
      task
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

async function updateTask(req, res) {
  try {
    const taskId = Number(req.params.id);

    if (
      !Number.isInteger(taskId) ||
      taskId <= 0
    ) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const db = await dbPromise;

    const existingTask = await db.get(
      `
      SELECT *
      FROM tasks
      WHERE id = ? AND user_id = ?
      `,
      taskId,
      req.user.id
    );

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const {
      title = existingTask.title,
      description = existingTask.description,
      status = existingTask.status
    } = req.body;

    const validationError =
      validateTaskInput(
        title,
        description,
        status
      );

    if (validationError) {
      return res.status(400).json({
        message: validationError
      });
    }

    await db.run(
      `
      UPDATE tasks
      SET
        title = ?,
        description = ?,
        status = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND user_id = ?
      `,
      title.trim(),
      description.trim(),
      status,
      taskId,
      req.user.id
    );

    const updatedTask = await db.get(
      `
      SELECT *
      FROM tasks
      WHERE id = ? AND user_id = ?
      `,
      taskId,
      req.user.id
    );

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

async function deleteTask(req, res) {
  try {
    const taskId = Number(req.params.id);

    if (
      !Number.isInteger(taskId) ||
      taskId <= 0
    ) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const db = await dbPromise;

    const existingTask = await db.get(
      `
      SELECT id
      FROM tasks
      WHERE id = ? AND user_id = ?
      `,
      taskId,
      req.user.id
    );

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    await db.run(
      `
      DELETE FROM tasks
      WHERE id = ? AND user_id = ?
      `,
      taskId,
      req.user.id
    );

    return res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};