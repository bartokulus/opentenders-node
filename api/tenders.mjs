import {OpenTenders} from "../opentenders.mjs";

export default async function handler(req,res) {
  try {
    const data = await new OpenTenders().get("tenders");
    res.setHeader("Cache-Control","public, s-maxage=3600");
    res.status(200).json(data);
  } catch {
    res.status(502).json({error:"Check OPENTENDERS_API_KEY and the API quota."});
  }
}
