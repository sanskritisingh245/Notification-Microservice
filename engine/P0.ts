import { Resend } from 'resend';
import {createClient} from "redis";

const subscriber=createClient();

while(1){
    let msg;
    subscriber.brPop('P0',0);
    subscriber.on('message', (signup, message) => {
        msg=JSON.parse(message)
      console.log(`Received message: ${message}`);
    });
    
    const resend = new Resend('re_Rc2ZMiQd_Q537DrDdEqF9ZFZfSM2Lr7RN');
    
    (async function () {
      const { data, error } = await resend.emails.send({
        from: 'Acme <onboarding@resend.dev>',
        to: [msg.email],
        subject:msg.username,
        html: msg.template
      });
    
      if (error) {
        return console.error({ error });
      }
    
      console.log({ data });
    })();
    ​
    await subscriber.set('email', 1)

}

