require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const storyRoutes = require('./routes/stories');
const certRoutes = require('./routes/certifications');
const themeRoutes = require('./routes/theme');
const Message = require('./models/Message');
const User = require('./models/User');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/vortex')
  .then(() => console.log('MongoDB connecté'))
  .catch(err => console.error(err));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/certifications', certRoutes);
app.use('/api/theme', themeRoutes);

// Chat temps réel
io.on('connection', (socket) => {
  console.log('Nouvel utilisateur connecté :', socket.id);
  socket.on('join', (userId) => {
    socket.join(userId);
  });
  socket.on('sendMessage', async ({ sender, receiver, text }) => {
    const msg = new Message({ sender, receiver, text });
    await msg.save();
    io.to(receiver).emit('newMessage', msg);
    io.to(sender).emit('newMessage', msg);
  });
  socket.on('disconnect', () => {
    console.log('Utilisateur déconnecté');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Serveur VORTEX sur le port ${PORT}`));
