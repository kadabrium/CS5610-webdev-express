import {type Express, type Request, type Response} from "express";
import { KambazDbData } from "../Database";
import ModulesDao from "./dao";


export default function ModuleRoutes(app: Express, db: KambazDbData) {
  const dao = ModulesDao(db);
  const findModulesForCourse = (req: Request, res: Response) => {
    const { courseId } = req.params;
    res.json(dao.findModulesForCourse(courseId as string));
  };
  app.get("/api/courses/:courseId/modules", findModulesForCourse);

  const createModuleForCourse = (req, res) => {
    const { courseId } = req.params;
    const module = { ...req.body, course: courseId };
    const newModule = dao.createModule(module);
    res.json(newModule);
  };
  app.post("/api/courses/:courseId/modules", createModuleForCourse);

  const deleteModule = (req, res) => {
    const { moduleId } = req.params;
    dao.deleteModule(moduleId);
    res.sendStatus(200);
  };
  app.delete("/api/modules/:moduleId", deleteModule);

  const updateModule = (req, res) => {
    const { moduleId } = req.params;
    const status = dao.updateModule(moduleId, req.body);
    res.json(status);
  };
  app.put("/api/modules/:moduleId", updateModule);

}

