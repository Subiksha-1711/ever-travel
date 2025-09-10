import { adminDB } from "../../firebase/adminApp";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const snapshot = await adminDB.collection("spots").get();
      if (snapshot.empty) {
        return res.status(200).json([
          { id: "s1", name: "Morning Heritage Walk", location: "Old City", crowd_level: "low", rating: 4.8, price:500 },
          { id: "s2", name: "Sunset Photography Tour", location: "Hilltop", crowd_level: "medium", rating: 4.9, price:800 }
        ]);
      }
      const spots = snapshot.docs.map(d=>({id:d.id, ...d.data()}));
      res.status(200).json(spots);
    } catch (err) {
      res.status(500).json({error: err.message});
    }
  } else if (req.method === "POST") {
    const { id, crowd_level } = req.body;
    if (!id || !crowd_level) return res.status(400).json({error: "id and crowd_level required"});
    await adminDB.collection("spots").doc(id).set({crowd_level}, {merge:true});
    res.status(200).json({ok: true});
  } else res.status(405).end();
}
