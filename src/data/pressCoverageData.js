// Newspaper clippings carried over from the old WordPress site (same file paths, so old image links keep working).
const clippings = [
  "/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-10-at-09.56.14-1.jpeg",
  "/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-09-at-10.11.22-1.jpeg",
  "/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-16-at-13.00.10.jpeg",
  "/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-09.46.39.jpeg",
  "/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-14-at-06.19.24.jpeg",
  "/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-12-at-11.24.48.jpeg",
  "/wp-content/uploads/2026/05/WhatsApp-Image-2026-04-24-at-06.54.44.jpeg",
  "/wp-content/uploads/2026/05/WhatsApp-Image-2026-04-24-at-06.54.43.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-24-at-06.54.44.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-24-at-06.54.43.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-17-at-14.26.42.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-20-at-08.49.49.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-20-at-10.39.53.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-20-at-7.54.30-AM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-19-at-8.50.34-AM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-19-at-3.08.52-PM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-18-at-07.49.15.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-18-at-10.17.46.jpeg",
  "/wp-content/uploads/2026/04/1-1.jpeg",
  "/wp-content/uploads/2026/04/1-2.jpeg",
  "/wp-content/uploads/2026/04/1-3.jpeg",
  "/wp-content/uploads/2026/04/1-4.jpeg",
  "/wp-content/uploads/2026/04/1-5.jpeg",
  "/wp-content/uploads/2026/04/1-6.jpeg",
  "/wp-content/uploads/2026/04/1-7.jpeg",
  "/wp-content/uploads/2026/04/1-8.jpeg",
  "/wp-content/uploads/2026/04/1-9.jpeg",
  "/wp-content/uploads/2026/04/1-10.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.34-AM-1.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.37-AM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.36-AM-2.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.34-AM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.35-AM-1.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.36-AM-1.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.35-AM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.36-AM.jpeg",
  "/wp-content/uploads/2026/04/WhatsApp-Image-2026-03-31-at-10.17.37-AM-1.jpeg",
  "/wp-content/uploads/2026/03/1.jpeg",
  "/wp-content/uploads/2026/03/2.jpeg",
  "/wp-content/uploads/2026/03/3.jpeg",
  "/wp-content/uploads/2026/03/4.jpeg",
  "/wp-content/uploads/2026/03/5.jpg",
  "/wp-content/uploads/2026/03/6.jpeg",
  "/wp-content/uploads/2026/02/Good-luck-Farewell-2025-26.jpg",
  "/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-06-at-14.03.57-4.jpeg",
  "/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-06-at-14.03.57-1-2.jpeg",
  "/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-22-at-09.31.53-1-1.jpeg",
  "/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-22-at-09.31.53.jpeg",
  "/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-22-at-09.31.54.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.25-AM-1.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.25-AM.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.26-AM-1.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.27-AM-1-1-1.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.27-AM.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-17-at-11.07.49-AM.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.28-AM-2.jpeg",
  "/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-06-at-14.03.57.jpeg",
  "/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-06-at-14.03.57-1.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.26-AM.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-17-at-11.07.50-AM.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-17-at-11.07.49-AM-1.jpeg",
  "/wp-content/uploads/2025/08/Desh-Sevak.jpg",
  "/wp-content/uploads/2025/08/Disha-Marg.jpg",
  "/wp-content/uploads/2025/08/Jagran.jpeg",
  "/wp-content/uploads/2025/08/Panchkula-Desh-Pyar.jpeg",
  "/wp-content/uploads/2025/08/Punjabi-Tribune.jpg",
  "/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-04-at-10.13.06-AM.jpeg",
  "/wp-content/uploads/2025/05/B2C02D6D.jpg",
  "/wp-content/uploads/2025/05/923ABB44.jpg",
  "/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-20-at-9.25.33-AM.jpeg",
  "/wp-content/uploads/2025/05/8C2F590D.jpg",
  "/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-14-at-2.19.45-PM.jpeg",
  "/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-14-at-2.27.32-PM.jpeg",
  "/wp-content/uploads/2025/05/73B3367.jpg",
  "/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-14-at-2.20.14-PM.jpeg",
  "/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-14-at-2.20.14-PM-1.jpeg",
  "/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-08-at-8.31.27-AM-1.jpeg",
  "/wp-content/uploads/2025/03/Punjabi-Tribune.jpg",
  "/wp-content/uploads/2025/03/Chandigarh-Tribune.jpg",
  "/wp-content/uploads/2025/03/Desh-Sevak.jpg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-16-at-9.18.36-AM.jpeg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-17-at-12.53.20-PM.jpeg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-16-at-9.19.17-AM.jpeg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-06-at-10.02.43-AM-1.jpeg",
  "/wp-content/uploads/2025/02/8CF5C0C1.jpg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-06-at-10.33.11-AM.jpeg",
  "/wp-content/uploads/2025/02/tinkerbelle-news-.jpeg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-06-at-10.33.10-AM.jpeg",
  "/wp-content/uploads/2024/12/Panchkula-Bhaskar.jpeg",
  "/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-06-at-10.33.10-AM-1.jpeg",
  "/wp-content/uploads/2024/12/Desh-Sevak.jpg",
  "/wp-content/uploads/2025/02/tbs-news-2-.jpeg",
  "/wp-content/uploads/2024/12/Dainik-Savera.jpeg",
  "/wp-content/uploads/2024/12/Asmita-SQAY-4.jpg",
  "/wp-content/uploads/2024/12/Asmita-SQAY-3.jpg",
  "/wp-content/uploads/2024/12/4eaa5806-8bf1-4ea7-8804-fa45ec49a9e9.jpg",
  "/wp-content/uploads/2024/12/WhatsApp-Image-2024-05-15-at-14.19.00.jpg",
  "/wp-content/uploads/2024/12/a89f63f5-3e52-472d-9597-cb23c4d6a1f8.jpg",
  "/wp-content/uploads/2024/12/14th-Chess-Championship-1.jpg",
  "/wp-content/uploads/2024/12/World-Scholars-Cup-1.jpg",
  "/wp-content/uploads/2024/12/Desh-Sevak-1.jpg",
  "/wp-content/uploads/2024/12/Punjabi-Tribune.jpg",
  "/wp-content/uploads/2024/12/Asmita-SQAY-5.jpg",
  "/wp-content/uploads/2024/12/Asmita-SQAY-6.jpg",
  "/wp-content/uploads/2024/12/Asmita-SQAY-1.jpg",
  "/wp-content/uploads/2024/12/Asmita-SQAY-2.jpg",
  "/wp-content/uploads/2025/02/4B823C73.jpg"
];

// Date of a clipping: the date in a WhatsApp file name when there is one,
// otherwise the month folder it was uploaded to (start of that month).
export function getClippingMeta(src) {
  let title = "Press Coverage";
  const filename = src.split("/").pop().replace(/\.[^.]+$/, "");
  if (/tribune/i.test(filename)) title = filename.replace(/-/g, " ");
  else if (/bhaskar/i.test(filename)) title = filename.replace(/-/g, " ");
  else if (/jagran/i.test(filename)) title = "Dainik Jagran";
  else if (/desh-sevak/i.test(filename)) title = "Desh Sevak";
  else if (/savera/i.test(filename)) title = "Dainik Savera";
  else if (/sqay/i.test(filename)) title = "Sqay Championship";
  else if (/chess/i.test(filename)) title = "Chess Championship";
  else if (/world-scholars/i.test(filename)) title = "World Scholars Cup";
  else if (/farewell/i.test(filename)) title = "Farewell News";
  else if (/tinkerbelle/i.test(filename)) title = "Tinkerbelle News";

  const m = src.match(/WhatsApp-Image-(\d{4})-(\d{2})-(\d{2})-at-(\d{1,2})\.(\d{2})\.(\d{2})(?:-(AM|PM))?/);
  if (m) {
    let hour = Number(m[4]);
    if (m[7] === "PM" && hour < 12) hour += 12;
    if (m[7] === "AM" && hour === 12) hour = 0;
    const time = Date.UTC(+m[1], +m[2] - 1, +m[3], hour, +m[5], +m[6]);
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    const dateFormatted = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    return {
      src,
      title,
      year: m[1],
      timestamp: time,
      dateFormatted
    };
  }

  const folder = src.match(/uploads\/(\d{4})\/(\d{2})\//);
  if (folder) {
    const time = Date.UTC(+folder[1], +folder[2] - 1, 1);
    const d = new Date(time);
    const dateFormatted = d.toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric"
    });
    return {
      src,
      title,
      year: folder[1],
      timestamp: time,
      dateFormatted
    };
  }

  return {
    src,
    title,
    year: "2024",
    timestamp: 0,
    dateFormatted: "Archive"
  };
}

export const pressClippings = [...clippings]
  .map(getClippingMeta)
  .sort((a, b) => b.timestamp - a.timestamp);

// Newest first (array of image paths for backward-compatibility)
export const pressImages = pressClippings.map((c) => c.src);
