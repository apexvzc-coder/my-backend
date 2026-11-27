const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/api/users') {
        res.writeHead(200);
        res.end(JSON.stringify({ message: "Сәлем! Бұл менің жаңа бэкендім!" }));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "Бет табылмады" }));
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Сервер іске қосылды`);
});
