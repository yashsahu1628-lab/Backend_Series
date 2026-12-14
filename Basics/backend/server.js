import express from 'express';

const app = express()

app.get('/', (req, res) => {
    res.send("Server is ready");
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            "id": 1,
            "category": "Programming",
            "setup": "Why do programmers prefer dark mode?",
            "punchline": "Because light attracts bugs."
        },
        {
            "id": 2,
            "category": "Pun",
            "setup": "What do you call a fake noodle?",
            "punchline": "An impasta."
        },
        {
            "id": 3,
            "category": "Science",
            "setup": "Why don't scientists trust atoms?",
            "punchline": "Because they make up everything."
        },
        {
            "id": 4,
            "category": "Animals",
            "setup": "What do you call a bear with no teeth?",
            "punchline": "A gummy bear."
        },
        {
            "id": 5,
            "category": "Work",
            "setup": "Why did the scarecrow win an award?",
            "punchline": "Because he was outstanding in his field."
        }
    ]
    res.send(jokes)
})

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`)
})