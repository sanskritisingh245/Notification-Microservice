import {createClient} from "redis";
import { prisma } from "../../backend/db"
import {renderTemplate} from "../template/index"


const subscriber=createClient();
const publisher=createClient();
while(1){  
    let msg;
    subscriber.brPop('marketing',0);
    subscriber.on('message', (marketing, message) => {
        msg=JSON.parse(message)
      console.log(`Received message: ${message}`);
    });
   
    
    const requiredTemplate=msg.template;

    let template;
    let variables;
    if(requiredTemplate === "marketing-email"){
        template=renderTemplate(requiredTemplate, )
    }
    if(msg.user === "ALL"){
        const AllUser= await prisma.user.findMany()
        variables={
            template,
            AllUser.email 
        }
    }

    await subscriber.set('email', 0)

    publisher.lPush('P2',JSON.stringify(variables) )



    
    
}



