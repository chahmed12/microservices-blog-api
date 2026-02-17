const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(cors());


app.use((req, res, next) => {
  console.log(`[GATEWAY] Reçu : ${req.method} ${req.url}`);
  next();
});




app.use('/api/users', createProxyMiddleware({
  target: process.env.USER_SERVICE_URL, 
  changeOrigin: true,
  pathRewrite: {
    '^/': '/api/users/', 
  },
  onError: (err, req, res) => res.status(500).send('User Service Down')
}));


app.use('/api/posts', createProxyMiddleware({
  target: process.env.POST_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/': '/api/posts/', 
  },
  onError: (err, req, res) => res.status(500).send('Post Service Down')
}));


app.use('/api/comments', createProxyMiddleware({
  target: process.env.COMMENT_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/': '/api/comments/', 
  },
  onError: (err, req, res) => res.status(500).send('Comment Service Down')
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Gateway prête sur le port ${PORT}`);
});