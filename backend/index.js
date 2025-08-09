import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const app = express()
const PORT = 5000

app.use(cors({origin: '*'}))
app.use(express.json())

app.post('/api/hint', async (req, res) => {
  const { problemTitle, difficulty } = req.body
  console.log('Received title:', problemTitle, 'Difficulty:', difficulty)

  try {
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + process.env.GEMINI_API_KEY,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Give a helpful hint for solving the LeetCode problem titled "${problemTitle}" with difficulty "${difficulty}". Do NOT provide the solution.`
                }
              ]
            }
          ]
        })
      }
    )

    const data = await response.json()

    if (data.error) {
      console.error('❌ Gemini error:', data)
      return res.status(500).json({ error: data.error.message })
    }

    const hint = data.candidates?.[0]?.content?.parts?.[0]?.text
    console.log('✅ Hint generated:', hint)

    res.json({ hint, success: true })
  } catch (error) {
    console.error('Server error:', error)
    res.status(500).json({ error: 'Internal Server Error', success: false })
  }
})

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`)
})
