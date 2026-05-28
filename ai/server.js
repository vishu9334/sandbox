import "dotenv/config";
import app from './src/app.js';



app.listen(3000, "0.0.0.0", () => {
  console.log("AI server running on port 3000");
});