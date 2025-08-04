const express=require('express');
const router=express.Router();
const ProductRoutes=require('../controller/product');

router.get('/bashboard_products', ProductRoutes.displayProduct);
router.post('/insert',ProductRoutes.insertProduct);
router.put('/update/:title', ProductRoutes.updateProducts);
router.delete('/delete/:title',ProductRoutes.deleteProducts);

module.exports=router;