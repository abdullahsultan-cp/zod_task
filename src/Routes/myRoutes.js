const express = require('express');
const router = express.Router();

const controller = require('../Controllers/controller.js');
const upload = require('../Middleware/myMiddleware.js');

router.get("/get-posts", controller.getPosts);
router.post("/create-post", controller.createPost);
router.post('/with-data/posts', upload.array('files', 5), controller.sendPosts);
router.put("/update-post/:id", controller.updatePost);
router.patch("/delete-post/:id", controller.deletePost);




router.get('/get-posts-zod',  controller.getPostsZod);
router.post('/create-post-zod',controller.createPostZod);


router.post('/upload', upload.array('file', 3), controller.uploadFiles);

module.exports = router;