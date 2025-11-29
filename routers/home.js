import { Router } from "express";
import { getGoods, goodsPath } from "../utilities/goods.js";
const router = Router();

router.get("/", async (req, res) => {
    const goods = await getGoods();
    const phones = goods.phones.sort(() => Math.random() - 0.5).slice(0, 4);
    const laptops = goods.laptops.sort(() => Math.random() - 0.5).slice(0, 4);
    res.render("main", { phones, laptops });
});
router.get("/download/goods", (req, res) => {
    res.download(goodsPath(), "goods.json");
});
export default router;
