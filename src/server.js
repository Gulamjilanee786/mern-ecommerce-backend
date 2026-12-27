import app from "./app.js";
import http from "http";
import { connectDatabase } from "./config/db.config.js";

const PORT = 8080;
const DB_URI = "mongodb://localhost:27017/team_7_am_db";

//* connect server
const server = http.createServer(app);

//* connect database
connectDatabase(DB_URI);

//* listen on port
server.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
