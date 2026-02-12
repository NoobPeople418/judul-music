import { daftarLagu } from "./list-nama2-music";
import { genreMusic } from "./list-genre-music";

const music = daftarLagu.map((x, y) => {
  return {
    nama: x,
    genre: genreMusic[y],
  }
})

music.map((data) => {
  console.log(`Judul Lagu: ${data.nama}`)
})
music.map((data) => {
  console.log(`Genre Lagu: ${data.genre}`)
})
