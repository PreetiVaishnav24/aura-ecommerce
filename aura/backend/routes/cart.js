const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/cartController');
router.use(auth);
router.get('/', c.get);
router.post('/', c.add);
router.delete('/:id', c.remove);
module.exports = router;
