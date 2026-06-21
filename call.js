const twilio = require("twilio");

const accountSid = "";
const authToken = "";

const client = twilio(accountSid, authToken);

client.calls.create({
    to: "",
    from: "",
    url: "https://shala-unstrewed-norene.ngrok-free.dev/voice"
})
.then(call => {
    console.log("Call Started:", call.sid);
})
.catch(console.error);
