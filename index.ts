//import express /*,{type Request}*/ from "express";
//import * as exp from "express";
import express, {type Express} from "express";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import cors from "cors";
import db from "./Kambaz/Database";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import "dotenv/config";
import session from "express-session";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";

const app: Express = express();

// Frontends allowed to call this server with cookies. CLIENT_URL may list
// several, comma-separated (e.g. the Vercel production URL and a branch URL).
// CORS compares each to the browser's Origin header exactly, and an Origin
// never ends in "/", so trailing slashes are stripped.
const CLIENT_URLS = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);
app.use(cors({
  credentials: true,
  origin: CLIENT_URLS,
}));

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
  proxy: undefined,
  cookie: undefined
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
app.use(express.json());
Hello(app);
Lab5(app);
// paths declared in routes become accessible after registering here 
UserRoutes(app, db);
CourseRoutes(app, db);
ModuleRoutes(app, db);
AssignmentRoutes(app, db);
EnrollmentRoutes(app, db);
app.listen(process.env.PORT || 4000);