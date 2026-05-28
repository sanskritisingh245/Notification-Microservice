import express from "express";
import {createClient} from "redis"

const app = express();
app.use(express.json());

const subscriber=createClient();
while(1){ 
    let subMsg:string="";
    subscriber.brPop('signup',0);
    subscriber.on('message', (signup, message) => {
        subMsg=message
      console.log(`Received message: ${message}`);
    });
    subscriber.lPush(`signup`, subMsg)
}



app.listen(4000, () => {
  console.log(`Server is running on port 4000`);
});
