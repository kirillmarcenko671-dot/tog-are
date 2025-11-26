const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')

const app = express()
app.use(cors())
app.use(express.json())

const pool = new Pool({
  user: 'user',
  host: 'db',
  database: 'catfacts',
  password: 'password',
  port: 5432,
})

// Initialize database with sample data
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS cat_facts (
        id SERIAL PRIMARY KEY,
        fact TEXT NOT NULL,
        length INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    const result = await pool.query('SELECT COUNT(*) FROM cat_facts')
    if (parseInt(result.rows[0].count) === 0) {
      const sampleFacts = [
        { fact: "Cats can rotate their ears 180 degrees.", length: 47 },
        { fact: "A group of cats is called a clowder.", length: 41 },
        { fact: "Cats spend approximately 30% of their waking hours grooming themselves.", length: 78 },
        { fact: "The oldest known pet cat existed 9,500 years ago.", length: 50 },
        { fact: "Cats have a special reflective layer in their eyes called the tapetum lucidum.", length: 85 }
      ]

      for (const factData of sampleFacts) {
        await pool.query(
          'INSERT INTO cat_facts (fact, length) VALUES ($1, $2)',
          [factData.fact, factData.length]
        )
      }
      console.log('Sample data inserted')
    }
  } catch (error) {
    console.error('Database initialization error:', error)
  }
}

// Get all facts
app.get('/facts', async (req, res) => {
  try {
    const { search = '' } = req.query
    
    let query = 'SELECT * FROM cat_facts'
    const params = []
    
    if (search) {
      query += ' WHERE fact ILIKE $1'
      params.push(`%${search}%`)
    }
    
    query += ' ORDER BY created_at DESC'
    
    const result = await pool.query(query, params)
    
    res.json({
      facts: result.rows,
      total: result.rows.length
    })
  } catch (error) {
    console.error('Error fetching facts:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get random fact
app.get('/facts/random', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM cat_facts ORDER BY RANDOM() LIMIT 1'
    )
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'No facts found' })
    }
    
    res.json(result.rows[0])
  } catch (error) {
    console.error('Error fetching random fact:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'facts-service' })
})

const PORT = 3002

app.listen(PORT, async () => {
  await initDb()
  console.log(`Facts service running on port ${PORT}`)
})