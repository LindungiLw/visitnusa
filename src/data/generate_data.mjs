// @ts-check
/**
 * Sumber data tunggal untuk src/data/culinary.json.
 *
 * Jalankan dari root proyek:
 *   node src/data/generate_data.mjs
 *
 * Foto masakan diambil dari Wikimedia Commons (lisensi bebas: CC BY/CC BY-SA,
 * domain publik, dan satu GFDL; atribusi lewat `image_source`). Dipakai
 * thumbnail 960px — satu-satunya ukuran standar yang dilayani Wikimedia untuk
 * file ini — atau file asli bila sumbernya lebih kecil dari 960px (thumbnail
 * hanya akan di-upscale). Foto landmark dari Unsplash dan belum dipakai di UI.
 *
 * File ini dicek `tsc` (lewat komentar ts-check dan anotasi tipe JSDoc di
 * bawah) sehingga entri yang kurang field atau salah bentuk ketahuan saat
 * `npm run build`.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import("../types/culinary").Culinary[]} */
const culinary = [
  {
    "id": 1,
    "name": "Mie Aceh",
    "origin": "Aceh",
    "description": "Mie kuning tebal dengan irisan daging sapi atau makanan laut disajikan dalam sup sejenis kari yang gurih dan pedas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Mie_Aceh_with_beef.jpg/960px-Mie_Aceh_with_beef.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Mie_Aceh_with_beef.jpg",
    "coordinates": [5.5483, 95.3238],
    "landmark_image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 2,
    "name": "Bika Ambon",
    "origin": "Sumatera Utara",
    "description": "Kue tradisional dengan tekstur berongga dan rasa manis legit, khas dari Medan.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Kue_bika_ambon.JPG/960px-Kue_bika_ambon.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Kue_bika_ambon.JPG",
    "coordinates": [3.5952, 98.6722],
    "landmark_image_url": "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 3,
    "name": "Rendang",
    "origin": "Sumatera Barat",
    "description": "Daging sapi yang dimasak perlahan dengan santan dan kaya akan rempah-rempah hingga bumbunya meresap dan kering.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Rendang_daging_sapi_asli_Padang.JPG/960px-Rendang_daging_sapi_asli_Padang.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Rendang_daging_sapi_asli_Padang.JPG",
    "coordinates": [-0.9471, 100.4172],
    "landmark_image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto gulai ayam (belum ada foto gulai ikan patin).
  {
    "id": 4,
    "name": "Gulai Ikan Patin",
    "origin": "Riau",
    "description": "Ikan patin yang dimasak dengan bumbu gulai kuning yang lezat dengan perpaduan rasa asam dan pedas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Gulai_ayam3.jpg/960px-Gulai_ayam3.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Gulai_ayam3.jpg",
    "coordinates": [0.5071, 101.4451],
    "landmark_image_url": "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 5,
    "name": "Otak-otak",
    "origin": "Kepulauan Riau",
    "description": "Campuran daging ikan cincang dan bumbu yang dibungkus daun kelapa dan dipanggang.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Otak-otak.jpg/960px-Otak-otak.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Otak-otak.jpg",
    "coordinates": [0.9167, 104.45],
    "landmark_image_url": "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 6,
    "name": "Tempoyak Ikan",
    "origin": "Jambi",
    "description": "Masakan berbahan dasar fermentasi durian yang dipadukan dengan ikan patin atau gabus.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Tempoyak_Ikan_Patin_2.JPG/960px-Tempoyak_Ikan_Patin_2.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Tempoyak_Ikan_Patin_2.JPG",
    "coordinates": [-1.6101, 103.6131],
    "landmark_image_url": "https://images.unsplash.com/photo-1571867424488-4565932edb41?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 7,
    "name": "Pempek",
    "origin": "Sumatera Selatan",
    "description": "Olahan daging ikan giling dan tepung kanji yang digoreng, disajikan dengan kuah cuko yang asam, manis, dan pedas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Pempek_Kuah_Cuko.jpg/960px-Pempek_Kuah_Cuko.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Pempek_Kuah_Cuko.jpg",
    "coordinates": [-2.9909, 104.7566],
    "landmark_image_url": "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 8,
    "name": "Lempah Kuning",
    "origin": "Bangka Belitung",
    "description": "Sup ikan dengan kuah kuning bercita rasa asam pedas segar yang khas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Lempah_kuning.JPG/960px-Lempah_kuning.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Lempah_kuning.JPG",
    "coordinates": [-2.129, 106.1],
    "landmark_image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 9,
    "name": "Pendap",
    "origin": "Bengkulu",
    "description": "Makanan dari ikan yang dicampur bumbu pedas, parutan kelapa, dan dibungkus daun talas kemudian direbus.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Pendap_from_Bengkulu_-_IMG_20220210_181317_298.jpg/960px-Pendap_from_Bengkulu_-_IMG_20220210_181317_298.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Pendap_from_Bengkulu_-_IMG_20220210_181317_298.jpg",
    "coordinates": [-3.7928, 102.2608],
    "landmark_image_url": "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 10,
    "name": "Seruit",
    "origin": "Lampung",
    "description": "Hidangan ikan bakar yang disajikan dengan sambal terasi, tempoyak, atau mangga.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Sambal_seruit_dan_ikan_bakar.jpg/960px-Sambal_seruit_dan_ikan_bakar.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Sambal_seruit_dan_ikan_bakar.jpg",
    "coordinates": [-5.45, 105.2667],
    "landmark_image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 11,
    "name": "Sate Bandeng",
    "origin": "Banten",
    "description": "Sate dari ikan bandeng tanpa duri yang dihancurkan lalu dicampur bumbu dan dibakar.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Sate_Bandeng_2.jpg/960px-Sate_Bandeng_2.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Sate_Bandeng_2.jpg",
    "coordinates": [-6.12, 106.1503],
    "landmark_image_url": "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 12,
    "name": "Kerak Telor",
    "origin": "DKI Jakarta",
    "description": "Jajanan khas Betawi dari ketan putih, telur, ebi sangrai kering ditambah bawang merah goreng.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Kerak_telor_Betawi.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Kerak_telor_Betawi.jpg",
    "coordinates": [-6.2088, 106.8456],
    "landmark_image_url": "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 13,
    "name": "Surabi",
    "origin": "Jawa Barat",
    "description": "Jajanan tradisional seperti pancake yang terbuat dari tepung beras dan santan dengan aneka topping.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Serabi-01.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Serabi-01.jpg",
    "coordinates": [-6.9175, 107.6191],
    "landmark_image_url": "https://images.unsplash.com/photo-1571867424488-4565932edb41?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 14,
    "name": "Lumpia",
    "origin": "Jawa Tengah",
    "description": "Gulungan kulit pastry tipis berisi rebung, telur, ayam, atau udang khas Semarang.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Loenpia_Semarang.JPG/960px-Loenpia_Semarang.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Loenpia_Semarang.JPG",
    "coordinates": [-6.9667, 110.4167],
    "landmark_image_url": "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 15,
    "name": "Gudeg",
    "origin": "DI Yogyakarta",
    "description": "Sayur nangka muda yang dimasak perlahan dengan santan dan gula aren.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Nasi_Gudeg.jpg/960px-Nasi_Gudeg.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Nasi_Gudeg.jpg",
    "coordinates": [-7.797, 110.3705],
    "landmark_image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 16,
    "name": "Rawon",
    "origin": "Jawa Timur",
    "description": "Sup daging sapi dengan kuah hitam pekat yang khas karena menggunakan kluwek.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Rawon_Setan.jpg/960px-Rawon_Setan.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Rawon_Setan.jpg",
    "coordinates": [-7.2504, 112.7688],
    "landmark_image_url": "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 17,
    "name": "Ayam Betutu",
    "origin": "Bali",
    "description": "Ayam atau bebek utuh yang diisi bumbu lengkap, lalu dipanggang dalam api sekam.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Ayam_Betutu.jpg/960px-Ayam_Betutu.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Ayam_Betutu.jpg",
    "coordinates": [-8.65, 115.2167],
    "landmark_image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 18,
    "name": "Ayam Taliwang",
    "origin": "Nusa Tenggara Barat",
    "description": "Ayam bakar khas Lombok dengan bumbu pedas ekstra yang sangat menggugah selera.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Ayam_bakar_khas_Taliwang_2.JPG/960px-Ayam_bakar_khas_Taliwang_2.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Ayam_bakar_khas_Taliwang_2.JPG",
    "coordinates": [-8.5833, 116.1167],
    "landmark_image_url": "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto se'i babi (belum ada foto se'i sapi).
  {
    "id": 19,
    "name": "Se'i Sapi",
    "origin": "Nusa Tenggara Timur",
    "description": "Daging asap khas Kupang yang diiris tipis dan dimasak dengan bumbu rempah lokal.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Se%27i_Babi_2.JPG/960px-Se%27i_Babi_2.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Se%27i_Babi_2.JPG",
    "coordinates": [-10.1667, 123.5833],
    "landmark_image_url": "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 20,
    "name": "Bubur Pedas",
    "origin": "Kalimantan Barat",
    "description": "Bubur dengan campuran berbagai macam sayur dan rempah, khas Sambas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Bubur_100618-4100_sbs.jpg/960px-Bubur_100618-4100_sbs.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Bubur_100618-4100_sbs.jpg",
    "coordinates": [-0.0227, 109.3333],
    "landmark_image_url": "https://images.unsplash.com/photo-1571867424488-4565932edb41?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 21,
    "name": "Juhu Singkah",
    "origin": "Kalimantan Tengah",
    "description": "Makanan khas suku Dayak berupa sayur rotan muda.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Juhu_Umbut_Rotan_Ikan_Nila.jpg/960px-Juhu_Umbut_Rotan_Ikan_Nila.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Juhu_Umbut_Rotan_Ikan_Nila.jpg",
    "coordinates": [-2.2083, 113.9167],
    "landmark_image_url": "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 22,
    "name": "Soto Banjar",
    "origin": "Kalimantan Selatan",
    "description": "Soto ayam berkuah bening kekuningan dengan aroma kapulaga, kayu manis dan cengkeh.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Soto_Banjar_ketupat.jpg/960px-Soto_Banjar_ketupat.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Soto_Banjar_ketupat.jpg",
    "coordinates": [-3.3167, 114.5833],
    "landmark_image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: satu-satunya foto Ayam Cincane di Commons; hanya 320x240 px dan berlisensi GFDL (bukan CC).
  {
    "id": 23,
    "name": "Ayam Cincane",
    "origin": "Kalimantan Timur",
    "description": "Ayam kampung bakar dengan lumuran bumbu rempah merah khas Samarinda.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Ayam-cincane.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Ayam-cincane.jpg",
    "coordinates": [-0.5022, 117.1536],
    "landmark_image_url": "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 24,
    "name": "Kepiting Soka",
    "origin": "Kalimantan Utara",
    "description": "Olahan kepiting cangkang lunak dari daerah Tarakan.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Soft-shell_crab_on_ice.jpg/960px-Soft-shell_crab_on_ice.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Soft-shell_crab_on_ice.jpg",
    "coordinates": [2.8333, 117.3667],
    "landmark_image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 25,
    "name": "Tinutuan",
    "origin": "Sulawesi Utara",
    "description": "Bubur khas Manado yang kaya akan sayuran seperti bayam, kangkung, dan labu kuning.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Tinutuan_bubur_Manado.JPG/960px-Tinutuan_bubur_Manado.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Tinutuan_bubur_Manado.JPG",
    "coordinates": [1.4833, 124.8333],
    "landmark_image_url": "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 26,
    "name": "Binte Biluhuta",
    "origin": "Gorontalo",
    "description": "Sup jagung dengan suwiran ikan cakalang atau udang, dikenal juga sebagai milu siram.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Binte_Biluhuta.jpg/960px-Binte_Biluhuta.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Binte_Biluhuta.jpg",
    "coordinates": [0.5333, 123.0667],
    "landmark_image_url": "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 27,
    "name": "Kaledo",
    "origin": "Sulawesi Tengah",
    "description": "Sup tulang kaki sapi khas Palu dengan kuah kaldu yang gurih dan pedas asam.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Sup_Kaledo.jpg/960px-Sup_Kaledo.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Sup_Kaledo.jpg",
    "coordinates": [-0.9, 119.8667],
    "landmark_image_url": "https://images.unsplash.com/photo-1571867424488-4565932edb41?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto pallu kaloa, sup ikan Bugis yang serupa.
  {
    "id": 28,
    "name": "Bau Peapi",
    "origin": "Sulawesi Barat",
    "description": "Olahan ikan berkuah kuning kecoklatan dengan rasa asam segar dan pedas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Pallu_Kaloa_02.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Pallu_Kaloa_02.jpg",
    "coordinates": [-2.6667, 118.8833],
    "landmark_image_url": "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 29,
    "name": "Coto Makassar",
    "origin": "Sulawesi Selatan",
    "description": "Soto jeroan dan daging sapi dengan kuah kental bercampur kacang tanah giling.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Kuliner_Coto_Makassar.jpg/960px-Kuliner_Coto_Makassar.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Kuliner_Coto_Makassar.jpg",
    "coordinates": [-5.1333, 119.4167],
    "landmark_image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto papeda (sinonggi serupa secara visual).
  {
    "id": 30,
    "name": "Sinonggi",
    "origin": "Sulawesi Tenggara",
    "description": "Makanan berbahan dasar pati sagu khas suku Tolaki, serupa dengan papeda.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Papeda_at_UGM._2013-12-22.jpg/960px-Papeda_at_UGM._2013-12-22.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Papeda_at_UGM._2013-12-22.jpg",
    "coordinates": [-3.9667, 122.5833],
    "landmark_image_url": "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto aneka hidangan Maluku.
  {
    "id": 31,
    "name": "Ikan Kuah Kuning",
    "origin": "Maluku",
    "description": "Ikan dengan kuah kuning kaya rempah, sering disajikan bersama papeda.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Maluku_dishes.jpg/960px-Maluku_dishes.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Maluku_dishes.jpg",
    "coordinates": [-3.7, 128.1667],
    "landmark_image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 32,
    "name": "Gohu Ikan",
    "origin": "Maluku Utara",
    "description": "Sashimi ala Ternate berbahan ikan tuna atau cakalang mentah bumbu pedas asam.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Gohu_Ikan_in_Ternate.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Gohu_Ikan_in_Ternate.jpg",
    "coordinates": [0.8, 127.3833],
    "landmark_image_url": "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 33,
    "name": "Papeda",
    "origin": "Papua",
    "description": "Bubur sagu transparan dengan tekstur lengket, makanan pokok asli Papua.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar_2.jpg/960px-Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar_2.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar_2.jpg",
    "coordinates": [-2.5333, 140.7],
    "landmark_image_url": "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto ikan bakar generik.
  {
    "id": 34,
    "name": "Ikan Bakar Manokwari",
    "origin": "Papua Barat",
    "description": "Ikan bakar yang disajikan dengan sambal mentah ulek khas Manokwari yang ekstra pedas.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Gurame_bakar_kecap_1.JPG/960px-Gurame_bakar_kecap_1.JPG",
    "image_source": "https://commons.wikimedia.org/wiki/File:Gurame_bakar_kecap_1.JPG",
    "coordinates": [-0.8667, 134.0833],
    "landmark_image_url": "https://images.unsplash.com/photo-1571867424488-4565932edb41?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto kue pais sagu (belum ada foto sagu sep).
  {
    "id": 35,
    "name": "Sagu Sep",
    "origin": "Papua Selatan",
    "description": "Olahan sagu yang dicampur kelapa dan daging bakar.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Kue_pais_sagu_2.jpg/960px-Kue_pais_sagu_2.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Kue_pais_sagu_2.jpg",
    "coordinates": [-8.4667, 140.3333],
    "landmark_image_url": "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto pie susu (kue lontar serupa).
  {
    "id": 36,
    "name": "Kue Lontar",
    "origin": "Papua Tengah",
    "description": "Kue pie susu khas Papua dengan rasa manis dan tekstur lembut.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Pie_Susu_Ajik_172402.jpg/960px-Pie_Susu_Ajik_172402.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Pie_Susu_Ajik_172402.jpg",
    "coordinates": [-3.3667, 135.5],
    "landmark_image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop"
  },
  // Catatan: foto lobster air tawar Cherax (udang selingkuh hidup).
  {
    "id": 37,
    "name": "Udang Selingkuh",
    "origin": "Papua Pegunungan",
    "description": "Udang air tawar berukuran besar dengan capit mirip kepiting khas Wamena.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Australian_red_claw_crayfish_%28Cherax_quadricarinatus%29.jpg/960px-Australian_red_claw_crayfish_%28Cherax_quadricarinatus%29.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Australian_red_claw_crayfish_%28Cherax_quadricarinatus%29.jpg",
    "coordinates": [-4.0833, 138.95],
    "landmark_image_url": "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": 38,
    "name": "Kapurung",
    "origin": "Papua Barat Daya",
    "description": "Sup sayuran dan ikan dengan bola-bola sagu kenyal.",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Kapurung_Luwu.jpg/960px-Kapurung_Luwu.jpg",
    "image_source": "https://commons.wikimedia.org/wiki/File:Kapurung_Luwu.jpg",
    "coordinates": [-0.8833, 131.25],
    "landmark_image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop"
  }
];

const outPath = join(__dirname, "culinary.json");
writeFileSync(outPath, JSON.stringify(culinary, null, 2) + "\n");
console.log(`Berhasil menulis ${culinary.length} data kuliner ke ${outPath}`);
