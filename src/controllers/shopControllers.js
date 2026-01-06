const storage = require('../models/storage');

async function index(req, res) {
    try {
        const search = req.query.search || "";
        const manga = await storage.findMangaByTitle(search);
        const comments = await storage.getAllComments();

        res.render("pages/index", {manga, search, comments});
    } catch (err) {
        res.status(500).send("Błąd serwera");
    }
}

async function addToFavorites(req, res) {
    await storage.addToFavorites(req.body.id);
    res.redirect("/");
}

async function addToRead(req, res) {
    await storage.addToRead(req.body.id);
    res.redirect("/");
}

async function removeFromFavorites(req, res) {
    await storage.removeFromFavorites(req.body.id);
    res.redirect("/");
}

async function removeFromRead(req, res) {
    await storage.removeFromRead(req.body.id);
    res.redirect("/");
}

// tu podstrony

async function showFavorites(req, res) {
    const manga = await storage.getFavorites();
    res.render("pages/favorites", {manga});
}

async function editFavorites(req, res) {
    const manga = await storage.getFavorites();
    res.render("pages/editFavorites", {manga});
}

async function showRead(req, res) {
    const manga = await storage.getRead();
    res.render("pages/read", {manga});
}

async function editRead(req, res) {
    const manga = await storage.getRead();
    res.render("pages/editRead", {manga});
}

async function addComment(req, res) {
    const { text } = req.body;

    if (text && text.trim() !== "") {
        await storage.addComment(text);
    }

    res.redirect("/");
}

async function editComment(req, res) {
    const { id, text } = req.body;
    await storage.updateComment(id, text);
    res.redirect("/");
}

async function deleteComment(req, res) {
    await storage.deleteComment(req.body.id);
    res.redirect("/");
}

module.exports = {index, showFavorites, editFavorites, showRead, editRead, addToFavorites, addToRead, 
    removeFromFavorites, removeFromRead, addComment, editComment, deleteComment};