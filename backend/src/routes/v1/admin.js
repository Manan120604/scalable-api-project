const router = require('express').Router();

const authenticate = require('../../middleware/auth');
const authorize = require('../../middleware/authorize');

const {
  getUsers
} = require('../../controllers/adminController');

router.get(
  '/users',
  authenticate,
  authorize('admin'),
  getUsers
);

module.exports = router;