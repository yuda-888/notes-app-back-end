const {
  addNoteHandler,
  getAllNotesHandler,
  getNoteByIdHandler,
  editNoteByIdHandler,
  deleteNoteByIdHandler,
} = require("./handler");

const routes = [
  // 1. Menambahkan Catatan Baru (Create)
  {
    method: "POST",
    path: "/notes",
    handler: addNoteHandler,
  },
  // 2. Menampilkan Seluruh Catatan (Read All)
  {
    method: "GET",
    path: "/notes",
    handler: getAllNotesHandler,
  },
  // 3. Menampilkan Catatan Spesifik (Read Specific)
  {
    method: "GET",
    path: "/notes/{id}",
    handler: getNoteByIdHandler,
  },
  // 4. Mengubah Catatan (Update)
  {
    method: "PUT",
    path: "/notes/{id}",
    handler: editNoteByIdHandler,
  },
  // 5. Menghapus Catatan (Delete)
  {
    method: "DELETE",
    path: "/notes/{id}",
    handler: deleteNoteByIdHandler,
  },
];

module.exports = routes;
