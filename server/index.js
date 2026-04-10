require('dotenv').config();
const express = require('express');
const multer = require('multer');
const ffmpeg = require('fluent-ffmpeg');
const Groq = require('groq-sdk');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');

const app = express();

// 1. IMPROVED CORS: Frontend se Authorization headers allow karne ke liye
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// FFmpeg Path check
if (process.env.FFMPEG_PATH) {
    ffmpeg.setFfmpegPath(process.env.FFMPEG_PATH);
}

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log(" SaaS Database Connected!"))
    .catch(err => console.error(" DB Connection Error:", err));

const QuizSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    filename: String,
    questions: Array,
    createdAt: { type: Date, default: Date.now }
});
const QuizModel = mongoose.model('Quiz', QuizSchema);

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const upload = multer({ dest: 'uploads/' });

// --- ROUTES ---

// API: Generate Quiz (Protected)
app.post('/generate-quiz', ClerkExpressRequireAuth(), upload.single('video'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "Video missing!" });

        const videoPath = req.file.path;
        const audioPath = path.join(uploadDir, `${req.file.filename}.mp3`);
        const userId = req.auth.userId; 

        console.log(`🎬 Processing for User: ${userId}`);

        ffmpeg(videoPath)
            .toFormat('mp3')
            .on('error', (err) => {
                console.error("FFmpeg Error:", err);
                if (fs.existsSync(videoPath)) fs.unlinkSync(videoPath);
                res.status(500).json({ error: "Audio extraction failed" });
            })
            .on('end', async () => {
                try {
                    const transcription = await groq.audio.transcriptions.create({
                        file: fs.createReadStream(audioPath),
                        model: "whisper-large-v3",
                    });

                    const chatCompletion = await groq.chat.completions.create({
                        messages: [
                            { 
                                role: "system", 
                                content: "Create a 5-question MCQ quiz in JSON format. Return ONLY a JSON object with a 'questions' array. Each question must have 'question', 'options' (array of 4), and 'answer' (the exact text of the correct option)." 
                            },
                            { role: "user", content: transcription.text }
                        ],
                        model: "llama-3.3-70b-versatile",
                        response_format: { type: "json_object" }
                    });

                    const quizData = JSON.parse(chatCompletion.choices[0].message.content);

                    const savedQuiz = await QuizModel.create({
                        userId: userId,
                        filename: req.file.originalname,
                        questions: quizData.questions
                    });

                    if (fs.existsSync(videoPath)) fs.unlinkSync(videoPath);
                    if (fs.existsSync(audioPath)) fs.unlinkSync(audioPath);

                    console.log(" Quiz saved for user:", userId);
                    res.json(savedQuiz);

                } catch (error) {
                    console.error("AI/DB Error:", error);
                    res.status(500).json({ error: "AI processing failed" });
                }
            })
            .save(audioPath);
    } catch (err) {
        next(err);
    }
});

// API: Get History (Protected)
app.get('/history', ClerkExpressRequireAuth(), async (req, res) => {
    try {
        const userId = req.auth.userId;
        console.log(` Fetching history for user: ${userId}`); // Debugging log
        const history = await QuizModel.find({ userId }).sort({ createdAt: -1 });
        res.json(history);
    } catch (err) {
        console.error("History Error:", err);
        res.status(500).json({ error: "Failed to fetch history" });
    }
});

// IMPORTANT: Clerk Error Handler
app.use((err, req, res, next) => {
    if (err.message === 'Unauthenticated') {
        // Yahan se hume pata chalega ki token missing hai ya invalid
        console.log(" Access Denied: Invalid or Missing Token");
        return res.status(401).json({ error: 'Please login again to continue' });
    }
    console.error("Internal Error:", err.stack);
    res.status(500).json({ error: 'Something went wrong on our end' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n SaaS Server running on port ${PORT}`);
    console.log(` Clerk Protection: ACTIVE`);
});