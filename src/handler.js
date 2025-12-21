const { nanoid } = require("nanoid");
const notes = require("./notes");

// 1. Handler Menambahkan Catatan (POST /notes)
const addNoteHandler = (request, h) => {
  const { title, tags, body } = request.payload; // Data dari client

  const id = nanoid(16); // ID unik 16 karakter
  const createdAt = new Date().toISOString(); // Waktu pembuatan [cite: 1031]
  const updatedAt = createdAt; // Waktu pembaruan pertama

  const newNote = {
    title,
    tags,
    body,
    id,
    createdAt,
    updatedAt,
  };

  notes.push(newNote); // Simpan catatan baru

  const isSuccess = notes.filter((note) => note.id === id).length > 0; // Cek keberhasilan

  if (isSuccess) {
    const response = h.response({
      status: "success",
      message: "Catatan berhasil ditambahkan",
      data: {
        noteId: id,
      },
    });
    response.code(201); // Status code 201 (Created)
    return response;
  }

  // Jika gagal (Misal: ID tidak unik, meskipun nanoid sangat kecil kemungkinannya)
  const response = h.response({
    status: "fail",
    message: "Catatan gagal ditambahkan",
  });
  response.code(500); // Status code 500 (Server Error) [cite: 973]
  return response;
};

// 2. Handler Mendapatkan Seluruh Catatan (GET /notes)
const getAllNotesHandler = () => ({
  status: "success",
  data: {
    // Hanya tampilkan id, title, tags, createdAt, updatedAt
    notes: notes.map((note) => ({
      id: note.id,
      title: note.title,
      tags: note.tags,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    })),
  },
});

// 3. Handler Mendapatkan Catatan Spesifik (GET /notes/{id})
const getNoteByIdHandler = (request, h) => {
  const { id } = request.params;
  const note = notes.filter((n) => n.id === id)[0]; // Cari berdasarkan ID

  if (note !== undefined) {
    return {
      status: "success",
      data: {
        note,
      },
    };
  }

  // Jika catatan tidak ditemukan
  const response = h.response({
    status: "fail",
    message: "Catatan tidak ditemukan",
  });
  response.code(404); // Status code 404 (Not Found) [cite: 981]
  return response;
};

// 4. Handler Mengubah Catatan (PUT /notes/{id})
const editNoteByIdHandler = (request, h) => {
  const { id } = request.params;
  const { title, tags, body } = request.payload; // Data perubahan dari client
  const updatedAt = new Date().toISOString();

  const index = notes.findIndex((note) => note.id === id); // Cari index catatan

  if (index !== -1) {
    notes[index] = {
      ...notes[index], // Pertahankan nilai id dan createdAt
      title,
      tags,
      body,
      updatedAt,
    };

    const response = h.response({
      status: "success",
      message: "Catatan berhasil diperbarui",
    });
    response.code(200);
    return response;
  }

  // Jika ID tidak ditemukan
  const response = h.response({
    status: "fail",
    message: "Gagal memperbarui catatan. Id tidak ditemukan",
  });
  response.code(404); // Status code 404 (Not Found) [cite: 987]
  return response;
};

// 5. Handler Menghapus Catatan (DELETE /notes/{id})
const deleteNoteByIdHandler = (request, h) => {
  const { id } = request.params;
  const index = notes.findIndex((note) => note.id === id); // Cari index catatan

  if (index !== -1) {
    notes.splice(index, 1); // Hapus catatan menggunakan splice() [cite: 699]
    const response = h.response({
      status: "success",
      message: "Catatan berhasil dihapus",
    });
    response.code(200);
    return response;
  }

  // Jika ID tidak ditemukan
  const response = h.response({
    status: "fail",
    message: "Catatan gagal dihapus. Id tidak ditemukan",
  });
  response.code(404); // Status code 404 (Not Found) [cite: 993]
  return response;
};

module.exports = {
  addNoteHandler,
  getAllNotesHandler,
  getNoteByIdHandler,
  editNoteByIdHandler,
  deleteNoteByIdHandler,
};
