import { Router } from "express";

import { getGoods } from "../utilities/goods.js";

const router = Router();

router.get("/", async (req, res) => {
    const goods = await getGoods();
    const categories = Object.keys(goods);
    res.render("category", { categories });
});

router.get("/:categoryName", async (req, res) => {
    const { categoryName } = req.params;
    const goods = await getGoods();

    if (!goods[categoryName]) {
        return res.status(404).send("Category not found");
    }

    res.render("category_single", { goods: goods[categoryName], category: categoryName });
});

export default router;
