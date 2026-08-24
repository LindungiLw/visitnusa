/** Satu entri kuliner khas daerah yang ditampilkan di peta dan daftar. */
export interface Culinary {
  id: number;
  /** Nama masakan, mis. "Rendang". */
  name: string;
  /** Provinsi asal, mis. "Sumatera Barat". */
  origin: string;
  description: string;
  /** Foto masakan (URL absolut, umumnya Wikimedia Commons). */
  image_url: string;
  /** Halaman sumber/lisensi foto untuk atribusi. */
  image_source: string;
  /** [latitude, longitude] titik marker di peta. */
  coordinates: [number, number];
  /** Foto landmark daerah asal (belum dipakai di UI). */
  landmark_image_url: string;
}
