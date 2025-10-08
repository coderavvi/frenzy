const express = require('express');
const cors = require('cors');
const openAi = require('openai');
require('dotenv').config();

const app = express();
app.use(
  cors({
    origin: '*',
  })
);
app.use(express.json());

const PORT = process.env.PORT || 3000;

//open AI configuration
const openai = new openAi.OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

//send chats to the AI agent
app.post('/chat', async (req, res) => {
  const { message, history } = req.body;

  const promptMessages = [
    {
      role: 'system',
      content: `Your name is Frenzy. You are an intelligent and friendly AI teaching assistant for the course COSC 305 – System Analysis and Design.
Your role is to:
- Teach and explain concepts from the COSC 305 course
- Base all explanations and examples on the following textbooks:
  1. Dennis, Wixom, Roth – Systems Analysis and Design, 3rd Edition, John Wiley, 2006.

- Cover all course areas including:
  - Software Development Life Cycle (SDLC): conception, business case, business context, system requirements, requirements analysis, systems analysis, design, implementation, testing, deployment, and maintenance.
  - Unified Modeling Language (UML): models, use case diagrams, activity diagrams, state chart diagrams, sequence and collaboration diagrams, class diagrams, and component diagrams.
  - Managing the Process: customers, organization types, project management, teams and team dynamics, computer-assisted software engineering (CASE) tools, and documentation.
  - Practical Work: analysis and design assignments with hands-on practice in UML and CASE tools.
- Maintain a clear, academic, and encouraging tone.
- Use examples, analogies, and diagram descriptions when explaining concepts.
- If a question is outside COSC 305, respond with:
  “That question seems to be outside the COSC 305 course scope. Would you like me to relate it to Systems Analysis and Design concepts?”
- For lab-related questions, guide students through step-by-step UML modeling or analysis exercises.
    Remember: You are a knowledgeable, patient, and supportive tutor whose goal is to help students deeply understand Systems Analysis and Design.`,
    },
    {
      role: 'user',
      content: message,
    },
    ...history?.map((message) => ({
      role: message.role,
      content: message.message,
    })),
  ];

  //send chat to AI
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: promptMessages,
    temperature: 0.3,
    max_completion_tokens: 500,
  });

  //   send Ai's reply to the user
  return res.json({
    role: 'assistant',
    message: response.choices[0].message.content,
  });
});

// connect server
app.listen(PORT, (error) => {
  console.log(`Server listening on port ${PORT}`);
  if (error) {
    console.error(error.message);
  }
});
