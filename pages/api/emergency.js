export default function handler(req,res){
  if(req.method==="POST"){
    const { type } = req.body;
    const db = {
      medical: { label:"Ambulance", number: "102" },
      police: { label:"Police", number: "100" },
      safety: { label:"Women Safety", number: "1091" }
    };
    return res.status(200).json(db[type] || {label:"General", number:"112"});
  } else res.status(405).end();
}
