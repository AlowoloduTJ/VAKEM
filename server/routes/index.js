const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const adminRoutes = require('./adminRoutes');
const warehouseRoutes = require('./warehouseRoutes');
const productionRoutes = require('./productionRoutes');
const ledgerRoutes = require('./ledgerRoutes');
const hrRoutes = require('./hrRoutes');
const auditRoutes = require('./auditRoutes');

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/warehouse', warehouseRoutes);
router.use('/production', productionRoutes);
router.use('/ledger', ledgerRoutes);
router.use('/hr', hrRoutes);
router.use('/audit', auditRoutes);

module.exports = router;
