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

// CORS compares this to the browser's Origin header exactly, and an Origin
// never ends in "/", so strip any trailing slash from the configured value.
const CLIENT_URL = (process.env.CLIENT_URL || "http://localhost:3000").replace(/\/+$/, "");
app.use(cors({
  credentials: true,
  origin: CLIENT_URL,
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