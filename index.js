import morgan from "morgan"
import express from "express"
import path from "path"
import { fileURLToPath } from "url"

const app = express();
const port = 3000;

// Resolve __dirname in an ES module so the views path is absolute
const __dirname = path.dirname(fileURLToPath(import.meta.url));
//morgan setup step:2
app.use(morgan("tiny"))


// Set up the Pug view engine
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Home view — passes title, heading, message, and a list
app.get("/", (req, res) => {
    res.render("index", {
        title: "Home | My Express App",
        heading: "Wazzzaaaap!",
        message: "This page is rendered with the Pug view engine.",
        features: ["Funny looking pugs", "Template variables", "Loops"]
    });
});

// About view — a second template, reusing the same layout
app.get("/about", (req, res) => {
    res.render("about", {
        title: "About | My Express App",
        heading: "About This App",
        message: "If you like small annoying barking then look no further!..."
    });
});

app.listen(port, () => {
    console.log("Listening on port: " + port);
});
