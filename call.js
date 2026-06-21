const twilio = require("twilio");

const accountSid = "ACe976ea83dff21f13571e6e37469070d2";
const authToken = "d214ed562e0598e281bb47f2d4e0cc54";

const client = twilio(accountSid, authToken);

client.calls.create({
    to: "+917867896369",
    from: "+19516291475",
    url: "https://shala-unstrewed-norene.ngrok-free.dev/voice"
})
.then(call => {
    console.log("Call Started:", call.sid);
})
.catch(console.error);
