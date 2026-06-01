const router = require('express').Router();

const authenticate = require('../../middleware/auth');

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../../controllers/taskController');

router.use(authenticate);

router.post('/', createTask);

router.get('/', getTasks);

router.get('/:id', getTaskById);

router.put('/:id', updateTask);

router.delete('/:id', deleteTask);

module.exports = router;