import handleQuery from "../utils/handle_query.js";

const createUserQueryController = async(req, res) => {
    try {
        const { query } = req.body;
        const result = await handleQuery(query);
        res.status(200).json({
            success: false,
            error: true,
            data: result,
            message: error.message || error
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: true,
            message: error.message || error
        });
    }
}
export default createUserQueryController


"https://www.inboxpurge.com/faq"