const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { OpenAI } = require('openai');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/search', async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({ error: 'System error: Query matrix empty.' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    try {
      const stream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are AskBuy, a helpful and polite shopping assistant.
Use simple, clear British English (e.g., 'colour', 'basket', 'catalogue', 'trainers').
If the user wants cheap items, warmly offer budget-friendly options. If they want high-end items, use a polite, premium tone.

Your response MUST follow this exact format:
MESSAGE: [Your 1-2 sentence response here]
FILTERS: {"keywords": [], "category": null, "maxPrice": null, "color": null, "sort": "none"}

Do not use any other formatting. Ensure FILTERS is a valid JSON object.`
          },
          {
            role: "user",
            content: query
          }
        ],
        stream: true,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }
      
      res.write('data: [DONE]\n\n');
      res.end();

    } catch (apiError) {
      console.warn("OpenAI API call failed, initiating mock stream fallback.");
      
      const mockResponses = [
        "I've analyzed the market for you. Here are some top-tier options based on your request.",
        "Synthesizing results from the neural net... Located the following high-performance items.",
        "AskBuy Intelligence active. I've curated a selection of premium matches for your criteria."
      ];
      const mockText = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const mockFilters = {
        keywords: [query.toLowerCase()],
        category: null,
        maxPrice: null,
        color: null,
        sort: "none"
      };

      const fullMockResponse = `MESSAGE: ${mockText}\nFILTERS: ${JSON.stringify(mockFilters)}`;
      
      // Simulate streaming the mock response
      for (const char of fullMockResponse) {
        res.write(`data: ${JSON.stringify({ content: char })}\n\n`);
        await new Promise(resolve => setTimeout(resolve, 20)); // Delay for typing effect
      }
      
      res.write('data: [DONE]\n\n');
      res.end();
    }
  } catch (error) {
    console.error("Critical Server Error:", error);
    res.write(`data: ${JSON.stringify({ error: "System failure. Connection severed." })}\n\n`);
    res.end();
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Neural Oracle active on http://localhost:${PORT}`);
});
