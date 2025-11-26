const express = require('express')
const cors = require('cors')
const { createProxyMiddleware } = require('http-proxy-middleware')

const app = express()
app.use(cors())
app.use(express.json())

// Service URLs
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://auth-service:3001'
const FACTS_SERVICE_URL = process.env.FACTS_SERVICE_URL || 'http://facts-service:3002'

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'api-gateway',
    timestamp: new Date().toISOString()
  })
})

// Proxy middleware for auth service
app.use('/api/auth', createProxyMiddleware({
  target: AUTH_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/auth': '/'
  },
  onError: (err, req, res) => {
    console.error('Auth service error:', err)
    res.status(503).json({ error: 'Auth service unavailable' })
  }
}))

// Proxy middleware for facts service
app.use('/api/facts', createProxyMiddleware({
  target: FACTS_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/facts': '/'
  },
  onError: (err, req, res) => {
    console.error('Facts service error:', err)
    res.status(503).json({ error: 'Facts service unavailable' })
  }
}))

// Root endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Cat Facts API Gateway',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      facts: '/api/facts'
    }
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error('Gateway error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`)
  console.log(`Auth service: ${AUTH_SERVICE_URL}`)
  console.log(`Facts service: ${FACTS_SERVICE_URL}`)
})