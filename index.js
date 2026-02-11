const express = require('express');
const mongoose = require('mongoose');
const userRouter = require('./Routes/UserRoutes');
const path = require('path');
const PrivateMessage = require('./Models/PrivateMessage');
const GroupMessage = require('./Models/GroupMessage');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(
  "mongodb+srv://nimaabady_2:9B8pXSQ9sJt1ZmX5@cluster0.q3vew1a.mongodb.net/chat_app_db?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(`MongoDB connection error: ${err}`));

const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}/`);
});

const io = require('socket.io')(server, {
    cors: { origin: "*", methods: ["GET","POST"] }
});

function createPrivDM(user1, user2) {
    const sortedUsers = [user1, user2].sort();
    return `${sortedUsers[0]}_${sortedUsers[1]}`;
}

io.on('connection', (socket) => {
    console.log(`New client connected: ${socket.id}`);

    socket.on('joinPrivateRoom', ({ userA, userB }) => {
        const room = createPrivDM(userA, userB);
        socket.join(room);
        console.log(`Socket ${socket.id} joined private room: ${room}`);
    });

    socket.on('sendPrivateMessage', async ({ from_user, to_user, message }) => {
        try {
            const room = createPrivDM(from_user, to_user);

            const newMessage = new PrivateMessage({ from_user, to_user, message });
            await newMessage.save();

            io.to(room).emit('receive_message', {
                from_user,
                to_user,
                message,
                dateSent: newMessage.dateSent,
                roomId: room
            });
        } catch (err) {
            console.error('Private message error:', err);
        }
    });

    socket.on('joinGroupRoom', async (roomId) => {
        socket.join(roomId);
        console.log(`Socket ${socket.id} joined group room: ${roomId}`);

        try {
            const previousMessages = await GroupMessage.find({ room: roomId }).sort({ dateSent: 1 });
            socket.emit('previousGroupMessages', previousMessages);
        } catch (err) {
            console.error('Error fetching previous group messages:', err);
        }
    });

    socket.on('sendGroupMessage', async ({ roomId, from_user, message }) => {
        try {
            const newMsg = new GroupMessage({ room: roomId, from_user, message });
            await newMsg.save();

            io.to(roomId).emit('receiveGroupMessage', {
                room: roomId,
                from_user,
                message,
                dateSent: newMsg.dateSent
            });
        } catch (err) {
            console.error('Group message error:', err);
        }
    });

    socket.on('disconnect', () => {
        console.log(`Client disconnected: ${socket.id}`);
    });
});

app.use(userRouter);

app.get('/', (req, res) => res.sendFile(path.join(__dirname, '/Views/home.html')));
app.get('/signup', (req, res) => res.sendFile(path.join(__dirname, '/Views/signUp.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, '/Views/login.html')));
app.get('/privateChat.html', (req, res) => res.sendFile(path.join(__dirname, '/Views/privateChat.html')));
app.get('/groupChat.html', (req, res) => res.sendFile(path.join(__dirname, '/Views/groupChat.html')));
