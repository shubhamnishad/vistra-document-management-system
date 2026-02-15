import { Request, Response } from "express";
import { globalSearchService } from "../services/search.service";

export const globalSearch = async (req: Request, res: Response) => {
  const query = String(req.query.q || "");

  const result = await globalSearchService(query);

  res.json(result);
};
