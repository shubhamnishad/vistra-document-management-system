import express from "express";
import folderRoutes from "./routes/folder.routes";
import documentRoutes from "./routes/document.routes";
import searchRoutes from "./routes/search.routes";
import { errorHandler } from "./middleware/error.middleware";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/folders", folderRoutes);
app.use("/documents", documentRoutes);
app.use("/search", searchRoutes);

app.get("/", (_, res) => {
  res.send("Vistra Document API running");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use(errorHandler);
