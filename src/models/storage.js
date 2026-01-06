const {ObjectId} = require('mongodb');
const {getDB} = require('../data/connection');

async function getAllManga() { // pobiera wszystkie dokumenty z kolekcji manga, sortuje je od najnowszych do najstarszych i zwraca je jako tablicę.
    const db = getDB();
    return await db.collection('manga').find().sort({createdAt: -1}).toArray();
}

async function getMangaById(id) { // nie wiem czy sie przyda, pobiera mange po id
    const db = getDB();
    return await db.collection('manga').findOne({_id: new ObjectId(id)});
}

async function getProfileById(id) { // to samo co wyżej tylko że z profilem
    const db = getDB();
    return await db.collection('profiles').findOne({_id: new ObjectId(id)});
}

async function addProfile(username, age) { // daoaje profil z nazwą, wiekiem i datą stworzenia
    const db = getDB();
    return await db.collection('profiles').insertOne({username, age, createdAt: new Date()});
}

async function findMangaByTitle(search) {
    const db = getDB();

    return db.collection("manga")
        .find({
        title: { $regex: search, $options: "i" } // to "i" robi że można wyszukiwać dużymi i małymi literami a i tak znajdzie
        }).toArray();
}

// dodawanie i usuwanie z ulubionych/przeczytanych

async function addToFavorites(id) {
    const db = getDB();
    return db.collection("manga").updateOne(
        { _id: new ObjectId(id) },
        { $set: { isFavorite: true } }
    );
}

async function removeFromFavorites(id) {
    const db = getDB();
    return db.collection("manga").updateOne(
        { _id: new ObjectId(id) },
        { $set: { isFavorite: false } }
    );
}

async function addToRead(id) {
    const db = getDB();
    return db.collection("manga").updateOne(
        { _id: new ObjectId(id) },
        { $set: { isRead: true } }
    );
}

async function removeFromRead(id) {
    const db = getDB();
    return db.collection("manga").updateOne(
        { _id: new ObjectId(id) },
        { $set: { isRead: false } }
    );
}

//poiberanie z bazy

async function getFavorites() {
    const db = getDB();
    return db.collection("manga").find({ isFavorite: true }).toArray();
}

async function getRead() {
    const db = getDB();
    return db.collection("manga").find({ isRead: true }).toArray();
}

//komentarze

async function getAllComments() {
    const db = getDB();
    return db.collection("comments").find().toArray();
}

async function addComment(text) {
    const db = getDB();
    return db.collection("comments").insertOne({
        text
    });
}

async function updateComment(id, text) {
    const db = getDB();
    return db.collection("comments").updateOne(
        { _id: new ObjectId(id) },
        { $set: { text } }
    );
}

async function deleteComment(id) {
    const db = getDB();
    return db.collection("comments").deleteOne({
        _id: new ObjectId(id)
    });
}


module.exports = {getAllManga, getMangaById, getProfileById, addProfile, findMangaByTitle, addToFavorites, removeFromFavorites,
     addToRead, removeFromRead, getFavorites, getRead, getAllComments, addComment, updateComment, deleteComment};