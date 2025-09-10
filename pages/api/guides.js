import { adminDB } from "../../firebase/adminApp";

export default async function handler(req,res){
  if(req.method==="GET"){
    try {
      const snap = await adminDB.collection("guides").get();
      if(snap.empty) {
        return res.status(200).json([
          { id:"g1", name:"Arun", rating:4.9, cost:700, languages:["English","Tamil"], experience:5 },
          { id:"g2", name:"Lakshmi", rating:4.5, cost:500, languages:["Hindi","English"], experience:3 }
        ]);
      }
      res.status(200).json(snap.docs.map(d=>({id:d.id, ...d.data()})));
    } catch(e){ res.status(500).json({error:e.message}); }
  } else res.status(405).end();
}
