const posts = require("../data/posts");


exports.createPost = (req, res) => {

    const { title, content, author, category } = req.body;

    if (!title || !content || !author || !category) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newPost = {
        id: posts.length + 1,
        title,
        content,
        author,
        category,
        createdDate: new Date()
    };

    posts.push(newPost);

    res.status(201).json({
        message: "Blog created successfully",
        data: newPost
    });
};


exports.getPosts = (req, res) => {
    res.json(posts);
};


exports.getPost = (req, res) => {

    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post);
};


exports.updatePost = (req, res) => {

    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const { title, content, author, category } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (author) post.author = author;
    if (category) post.category = category;

    res.json({
        message: "Post updated successfully",
        data: post
    });
};


exports.deletePost = (req, res) => {

    const id = parseInt(req.params.id);

    const index = posts.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    posts.splice(index, 1);

    res.json({
        message: "Post deleted successfully"
    });
};