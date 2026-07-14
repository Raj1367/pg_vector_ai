import {Router} from "express"
import createUserQueryController from "../controllers/create_user_query_controller.js"
import createDocumentEmbeddingsController from "../controllers/create_doc_embeddings_controller.js"


const router=Router()

router.post("/query",createUserQueryController)
router.post("/embed",createDocumentEmbeddingsController)

export default router