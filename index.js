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

// Serve the images folder as static files at /images
// e.g. images/pug_1.gif is reachable at http://localhost:3000/images/pug_1.gif
app.use("/images", express.static(path.join(__dirname, "images")));

// Home view: passes title, heading, message, and a list
app.get("/", (req, res) => {
    res.render("index", {
        title: "Home | My Express App",
        heading: "Wazzzaaaap!",
        message: "This page is rendered with the Pug view engine.",
        features: ["Funny looking pugs", "Template variables", "Loops"]
    });
});

// About view: a second template, reusing the same layout
app.get("/about", (req, res) => {
    res.render("about", {
        title: "About | My Express App",
        heading: "About This App",
        message: "If you like small annoying barking then look no further!..."
    });
});

// Download route: res.download() sends the file as an attachment,
// prompting the browser to save it instead of displaying it.
// I'll pass the filename relative to a `root` folder. (On this machine the
// project's absolute path contains "&" and spaces, which Express 5's
// underlying `send` library mishandles for absolute paths the root
// option avoids that and is the documented-safe pattern.)
app.get("/download", (req, res) => {
    res.download("pug_1.gif", "pug.gif", { root: path.join(__dirname, "images") });
});

app.listen(port, () => {
    console.log("Listening on port: " + port);
});
