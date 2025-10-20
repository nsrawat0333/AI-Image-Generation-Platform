import express from 'express';
import * as dotenv from 'dotenv';
import { Configuration, OpenAIApi } from 'openai';

dotenv.config();

const router = express.Router();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

router.route('/').get((req, res) => {
  res.status(200).json({ message: 'Hello from DALL-E!' });
});

router.route('/').post(async (req, res) => {
  try {
    const { prompt, size = '1024x1024' } = req.body;

    // Validate size
    const validSizes = ['256x256', '512x512', '1024x1024'];
    const imageSize = validSizes.includes(size) ? size : '1024x1024';

    const aiResponse = await openai.createImage({
      prompt,
      n: 1,
      size: imageSize,
      response_format: 'b64_json',
    });

    const image = aiResponse.data.data[0].b64_json;
    res.status(200).json({ photo: image });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      message: error?.response?.data?.error?.message || 'Something went wrong' 
    });
  }
});

export default router;
