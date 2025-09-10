import { adminDB } from "../../firebase/adminApp";

export default async function handler(req,res){
  try {
    const snap = await adminDB.collection("reviews").where("rating", ">=", 4.5).get();
    const reviews = !snap.empty ? snap.docs.map(d=>d.data()).slice(0,20) : [
      { id:"r1", user:"Anon", text:"Beautiful walk!", rating:4.8, source:"user" }
    ];
    res.status(200).json(reviews);
  } catch(e){ res.status(500).json({error:e.message}); }
}
