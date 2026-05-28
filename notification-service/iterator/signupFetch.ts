import {createClient} from "redis";
import { prisma } from "../../backend/db"
import {renderTemplate} from "../template/index"


const subscriber=createClient();
const publisher=createClient();
while(1){  
    let msg;
    subscriber.brPop('signup',0);
    subscriber.on('message', (signup, message) => {
        msg=JSON.parse(message)
      console.log(`Received message: ${message}`);
    });
    const userId=msg.user
    const user= await prisma.user.findUnique({
        where:{id:userId}
    })
    const email=user?.email;
    const username=user?.username;

    
    const requiredTemplate=msg.template;

    let template;
    if(requiredTemplate === "signup-success"){
        template=renderTemplate(requiredTemplate, )
    }

    const variables={
        email,
        username,
        template
    }

    await subscriber.set('email', 0)

    publisher.lPush('P1',JSON.stringify(variables) )



    
    
}



