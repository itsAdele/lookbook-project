const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { OpenAI } = require('openai');
require('dotenv').config();


const Evaluation = require('./models/evaluation');

const app = express();
app.use(cors());


app.use(express.json({ limit: '10mb' }));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connesso correttamente'))
    .catch(err => console.log('❌ Errore di connessione MongoDB:', err));

// --- ROTTA PER LA VALUTAZIONE ---
app.post('/api/evaluate', async (req, res) => {
    const { brand, status, category, image } = req.body;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "Sei un esperto di moda e reselling. Analizza l'immagine e i dati forniti. Restituisci un JSON con: suggested_price (numero), price_range (oggetto con min e max), motivation (stringa che spiega rarità, stagione e domanda), selling_tips (array di 3 consigli)."
                },
                {
                    role: "user",
                    content: [
                        { type: "text", text: `Dati capo: Brand: ${brand}, Stato: ${status}, Categoria: ${category}.` },
                        { type: "image_url", image_url: { url: image } }
                    ],
                },
            ],
            response_format: { type: "json_object" }
        });

        const aiData = JSON.parse(response.choices[0].message.content);

        const newEvaluation = new Evaluation({
            brand: brand || "Generico",
            category: category,
            status: status,
            suggested_price: aiData.suggested_price,
            price_range: {
                min: aiData.price_range.min,
                max: aiData.price_range.max
            },
            motivation: aiData.motivation,
            selling_tips: aiData.selling_tips,
            image_url: image
        });

        await newEvaluation.save();
        res.json(aiData);
        
    } catch (error) {
        console.error("Errore durante la valutazione:", error);
        res.status(500).json({ error: "Errore durante l'elaborazione dell'AI" });
    }
});

// --- ROTTA PER RECUPERARE LO STORICO ---
app.get('/api/history', async (req, res) => {
    try {
        const history = await Evaluation.find().sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: "Errore nel recupero dello storico" });
    }
});

// --- ROTTA MANCANTE: ELIMINAZIONE (Risolve l'errore 404) ---
app.delete('/api/history/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await Evaluation.findByIdAndDelete(id);
        res.json({ message: "Elemento eliminato con successo" });
    } catch (error) {
        console.error("Errore eliminazione:", error);
        res.status(500).json({ error: "Errore nel database durante l'eliminazione" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server in esecuzione sulla porta ${PORT}`));