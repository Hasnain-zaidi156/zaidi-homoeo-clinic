// Font files load karo taake Urdu (Jameel Noori Kasheeda, Urdu Najd)
// aur English (Fraunces, Mulish) fonts foran lagu hon.
// File na ho to koi error nahi aata — fallback fonts chalegi.
const FONTS = [
  ["Jameel Noori Kasheeda", "/fonts/jameel-noori-kasheeda.woff2"],
  ["Urdu Najd", "/fonts/UrduNajd.ttf"],
];

export default function loadLocalFonts() {
  FONTS.forEach(async ([family, url]) => {
    try {
      const res = await fetch(url);
      const type = res.headers.get("content-type") || "";
      if (!res.ok || type.includes("text/html")) return;
      const buf = await res.arrayBuffer();
      const face = new FontFace(family, buf, { display: "swap" });
      await face.load();
      document.fonts.add(face);
    } catch (e) {
      /* font nahi mila — browser fallback use karega */
    }
  });
}
