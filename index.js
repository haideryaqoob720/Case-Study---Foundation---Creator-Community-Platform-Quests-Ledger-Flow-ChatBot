const mongoose = require("mongoose");
const app = require("./server");
const nodeHtmlToImage = require("node-html-to-image");
const { indexHTML } = require("./templates/indexHTML");

async function connectDB() {
  const uri =
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/foundation-reference";
  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
}

// Connect to database, then listen
connectDB().then(() => {
  const port = Number(process.env.BASE_PORT || "5000");

  app.get("/api/test/img", async (req, res) => {
    try {
      const puppeteerOptions = {
        args: ["--no-sandbox"],
      };

      const image = await nodeHtmlToImage({
        html: indexHTML(),
        puppeteerArgs: puppeteerOptions,
      });
      res.writeHead(200, { "Content-Type": "image/png" });
      res.end(image, "binary");
    } catch (error) {
      console.error("Error generating get image:", error);
      res.status(500).send(`Internal Server Error: ${error.message}`);
    }
  });

  app.listen(port, "0.0.0.0", () => {
    console.log("Server is listening on port: ", port);
  });
});
