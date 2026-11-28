import {type Express, type Request, type Response} from "express";
import { KambazDbData, User } from "../Database";
import EnrollmentsDao from "./dao";

export default function EnrollmentRoutes(app: Express, db: KambazDbData) {
    const dao = EnrollmentsDao(db);

    const routeListEnrollments = (req: Request, res: Response) => {
        const { cid } = req.params;
        const enrollments = dao.listEnrollments().filter((enr) => enr.course === cid);
        res.json(enrollments);
    };
    app.get("/api/courses/:cid/enrollments", routeListEnrollments);

    const routeEnroll = (req: Request, res: Response) => {
        const { cid } = req.params;
        const currentUser: User = req.session["currentUser"] as User;
        if (!currentUser) return res.sendStatus(401);
        const newList = dao.enrollUserInCourse(currentUser._id, cid as string);
        res.json(newList);
    };
    app.post("/api/users/:uid/courses/:cid", routeEnroll);

    const routeUnEnroll = (req: Request, res: Response) => {
        const { cid } = req.params;
        const currentUser: User = req.session["currentUser"] as User;
        if (!currentUser) return res.sendStatus(401);
        dao.unenrollFromCourse(currentUser._id, cid as string);
        res.sendStatus(200);
    };
    app.delete("/api/users/:uid/courses/:cid", routeUnEnroll);

}