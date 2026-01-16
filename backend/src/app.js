import express from "express";

const app = express(); // create an Express application

app.use(express.json()); // middleware to parse JSON request bodies

import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

// routes declaration
app.use("/api/v1/users", userRouter); 
app.use("/api/v1/posts", postRouter);

// example route: http://localhost:4200/api/v1/users/register
// example route: http://localhost:4200/api/v1/posts/create

export default app;
