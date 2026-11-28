
const aiServices = require("../services/ai.service");

module.exports.getReview = async (req, res) => {
  try {
    const code = req.body.code;
    const language = req.body.language;

    if (!code) {
      return res.status(400).send("Prompt is required");
    }

    const response = await aiServices(code,language);

    return res.send(response);

  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).send("Something went wrong while reviewing the code");
  }
};
