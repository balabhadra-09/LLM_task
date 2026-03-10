const OpenAI = require("openai");

const apiKey = process.env.OPENAI_API_KEY;

const isOpenRouter = apiKey.startsWith("sk-or-");

const openai = new OpenAI({
  apiKey: apiKey,
  baseURL: isOpenRouter ? "https://openrouter.ai/api/v1" : undefined
});

exports.summarize = async (req, res) => {

  try {

    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        success:false,
        message:"Text required"
      });
    }

    if (text.length < 50) {
      return res.status(400).json({
        success:false,
        message:"Text too short"
      });
    }

    if (text.length > 10000) {
      return res.status(413).json({
        success:false,
        message:"Text too large"
      });
    }

    const response = await openai.chat.completions.create({
      model: isOpenRouter ? "openai/gpt-3.5-turbo" : "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Summarize this text in 3-6 bullet points (max 120 words):\n${text}`
        }
      ]
    });

    return res.status(200).json({
      success:true,
      summary: response.choices[0].message.content,
      model: isOpenRouter ? "openai/gpt-3.5-turbo" : "gpt-4o-mini"
    });

  } catch (error) {

    console.error(error.response?.data || error.message);

    res.status(502).json({
      success:false,
      message:"LLM service failed"
    });

  }

};