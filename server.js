import http from "http";
import fs from "fs/promises";
import path from "path";
import url from "url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename, __dirname);

const server = http.createServer(async(req, res) => {
  try {
    if (req.method === "GET") {
      let filePath;
      if (req.url === "/") {
        filePath = path.join(__dirname, "public", "index.html");
      } else if (req.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html");
      } else {
        throw new Error('Method not allowed')
      }
      const data = await fs.readFile(filePath);
      res.setHeader("Content_Type", "text/html")
      res.write(data)
      res.end()
    } 
    
    
  } catch (error) {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("Server error");
  }
});

server.listen(process.env.PORT || 8000, () => {
  console.log(`Server runnig on port ${process.env.PORT || 8000}`);
});
