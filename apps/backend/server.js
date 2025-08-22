const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });

const sequelize = require("./db/database");
const associations = require("./associations");
const app = require("./app");


const PORT = process.env.PORT || 8000;

sequelize
  // .sync({ alter: true }) 
  .authenticate()  // // ✅ Check connection only
  .then(() => {
    console.log("✅ Database connection established successfully.");
    app.listen(PORT, () => {
      console.log(
        `🚀 App running on PORT ${PORT} in ${process.env.NODE_ENV} mode`
      );
    });
  })
  .catch((err) => {
    console.error("❌ Unable to connect to the database:", err);
    process.exit(1); // exit on DB failure
  });
