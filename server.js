const express = require("express");
const twilio = require("twilio");

const app = express();

const accountSid = "ACe976ea83dff21f13571e6e37469070d2";
const authToken = "d214ed562e0598e281bb47f2d4e0cc54";

const client = twilio(accountSid, authToken);

app.use(express.urlencoded({ extended: false }));

// Outbound IVR Entry
app.post("/voice", (req, res) => {

    const twiml = new twilio.twiml.VoiceResponse();

    const gather = twiml.gather({
        numDigits: 1,
        action: "/floor",
        method: "POST"
    });

    gather.say(
        "Welcome to ODOO Cafe. Press 1 to continue your reservation."
    );

    res.type("text/xml");
    res.send(twiml.toString());
});

app.post("/floor", (req, res) => {

    const twiml = new twilio.twiml.VoiceResponse();

    const gather = twiml.gather({
        numDigits: 1,
        action: "/table",
        method: "POST"
    });

    gather.say(
        "Press 1 for Ground Floor. Press 2 for First Floor."
    );

    res.type("text/xml");
    res.send(twiml.toString());
});

app.post("/table", (req, res) => {

    const floor = req.body.Digits;

    const twiml = new twilio.twiml.VoiceResponse();

    const gather = twiml.gather({
        numDigits: 2,
        action: `/guests?floor=${floor}`,
        method: "POST"
    });

    gather.say(
        "Please enter your table number."
    );

    res.type("text/xml");
    res.send(twiml.toString());
});

app.post("/guests", (req, res) => {

    const floor = req.query.floor;
    const table = req.body.Digits;

    const twiml = new twilio.twiml.VoiceResponse();

    const gather = twiml.gather({
        numDigits: 2,
        action: `/confirm?floor=${floor}&table=${table}`,
        method: "POST"
    });

    gather.say(
        "Please enter number of guests."
    );

    res.type("text/xml");
    res.send(twiml.toString());
});

app.post("/confirm", async (req, res) => {

    const floor = req.query.floor;
    const table = req.query.table;
    const guests = req.body.Digits;

    const bookingId = "ODOO-" + Math.floor(1000 + Math.random() * 9000);

const customerName = "User";

    // SMS
try {

    const bookingId = "ODOO-" + Math.floor(1000 + Math.random() * 9000);

    await client.messages.create({

        body:
`🍽️ ODOO CAFE

━━━━━━━━━━━━━━━━━━

✅ RESERVATION CONFIRMED

👤 Guest Name: User

🏢 Floor: ${floor == 1 ? "Ground Floor" : "First Floor"}

🪑 Table Number: ${table}

👥 Guests: ${guests}

🆔 Booking ID: ${bookingId}

━━━━━━━━━━━━━━━━━━

📱 Your reservation has been successfully recorded.

💳 Your digital bill and reservation details are securely stored.

🙏 Thank you for choosing ODOO Cafe.

🌟 ODOO Cafe – Where Great Food Meets Great Experiences`,

        from: "+19516291475",
        to: "+917867896369"
    });

    console.log("SMS Sent Successfully");

} catch (err) {

    console.log("SMS Error:", err.message);

}

// WhatsApp
try {

    await client.messages.create({

        from: "whatsapp:+14155238886",

        to: "whatsapp:+917867896369",

        body:
`🍽️ ODOO CAFE

━━━━━━━━━━━━━━━━━━

✅ RESERVATION CONFIRMED

👤 Guest Name: User

🏢 Floor: ${floor == 1 ? "Ground Floor" : "First Floor"}

🪑 Table Number: ${table}

👥 Guests: ${guests}

🆔 Booking ID: ${bookingId}

━━━━━━━━━━━━━━━━━━

📍 Please arrive 10 minutes before your reservation.

📱 Show this message at reception for quick check-in.

💳 Digital bill available at ODOO Cafe.

🙏 Thank you for choosing ODOO Cafe.

🌟 ODOO Cafe – Where Great Food Meets Great Experiences`,

    });

    console.log("WhatsApp Sent Successfully");

} catch (err) {

    console.log("WhatsApp Error:", err.message);

}

    const twiml = new twilio.twiml.VoiceResponse();

    twiml.say(
        `Thank you for choosing ODOO Cafe.
        Your reservation has been successfully confirmed.
        Floor ${floor}.
        Table ${table}.
        Number of guests ${guests}.
        A confirmation message and digital bill will be sent to your SMS and WhatsApp shortly.
        Have a wonderful day.`
    );

    res.type("text/xml");
    res.send(twiml.toString());
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});
