const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

app.post('/webhook', (req, res) => {
    const incoming = req.body;
    console.log('Incoming request:', incoming);

    // Example response to Twilio
    const twiml = `<Response>
        <Say voice="alice">Hello! This is your AI receptionist. How can I help you today?</Say>
    </Response>`;

    res.type('text/xml');
    res.send(twiml);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));