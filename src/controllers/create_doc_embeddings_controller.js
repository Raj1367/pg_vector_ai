import handleEmbeddings from "../utils/handle_embedding.js";



const createDocumentEmbeddingsController = async (req, res) => {
    try {
        const { link } = req.body
        await handleEmbeddings(link);
        res.status(201).json({
            success: true,
            error: false,
            message: "Successfully Embedded"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: true,
            message: error.message || error
        });
    }
}

export default createDocumentEmbeddingsController