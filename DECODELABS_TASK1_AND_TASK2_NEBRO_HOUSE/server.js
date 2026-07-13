const express = require('express');
const fs = require('fs');

const app = express();
const port = 3000;
const messagesFile = "./data/messages.json";

app.use(express.static('public'));

app.use(express.json());

app.get("/api/status", function(request,response){
    response.json({
        success:true,
        message: "Nebro API is running successfully!"
    });
});

app.post("/api/messages", function(request, response){
    const name = request.body.name;
    const email = request.body.email;
    const message = request.body.message;

    if(!name || !email || !message){
        return response.status(400).json({
            success:false,
            message: "All fields are required."
        });
    }

    if(!email.includes("@")){
        return response.status(400).json({
            success:false,
            message: "Please provide a valid email address."
        });
    }

    const fileContents = fs.readFileSync(messagesFile, "utf8");

    messages = JSON.parse(fileContents);

    newMessage = {
        name: name,
        email: email,
        message: message
    };

    messages.push(newMessage);

    const updateMessagesFile = JSON.stringify(messages,null,2);

    fs.writeFileSync(messagesFile, updateMessagesFile, "utf8");

    response.status(201).json({
        success:true,
        message: "Yours message was recieved successfully and is queued for review.",
        submittedData: {
            name: name,
            email: email,
            message: message
        }
    });
});

app.listen(port,function(){
    console.log(`Server is running on http://localhost:${port}`)
});