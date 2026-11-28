import UsersDao from "./dao";


export default function UserRoutes(app, db) {
  const dao = UsersDao(db);
  let currentUser = null;

  const routeListAllUsers = (req, res) => {
    const users = dao.listAllUsers();
    res.json(users);
  }
  app.get("/api/users", routeListAllUsers);

  const signup = (req, res) => {
    const user = dao.findUserByUsername(req.body.username);
    if (user) {
      res.status(400).json({ message: "Username already in use" });
      return;
    }
    const currentUser = dao.createUser(req.body);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };
  app.post("/api/users/signup", signup);

  const signin = (req, res) => {
    const { username, password } = req.body;
    const currentUser = dao.findUserByCredentials(username, password);
    if (currentUser) {
      req.session["currentUser"] = currentUser;
      res.json(currentUser);
    } 
    else {
      res.status(401).json({ message: "Unable to login. Try again later." });
    }
  };
  app.post("/api/users/signin", signin);

  const signout = (req, res) => {
    currentUser = null;
    req.session.destroy();
    res.sendStatus(200);
  };
  app.post("/api/users/signout", signout);


  const profile = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(currentUser);
  };
  app.get("/api/users/profile", profile);

  const updateUser = (req, res) => {
    const userId = req.params.userId;
    const userUpdates = req.body;
    dao.updateUser(userId, userUpdates);
    currentUser = dao.findUserById(userId);
    res.json(currentUser);
  };
  app.put("/api/users/:userId", updateUser);
}