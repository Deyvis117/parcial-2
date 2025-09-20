const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitacion69.controller');

router.get('/', controller.index);
router.get('/create', controller.createForm);
router.post('/', controller.store);
router.get('/search', controller.search);
router.get('/:id', controller.show);

module.exports = router;
