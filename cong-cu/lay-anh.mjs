// Đọc danh sách ảnh trong thư mục Google Drive công khai, ghi ra app/anh-truong.json
// Chạy: node cong-cu/lay-anh.mjs
import { readFile, writeFile } from "node:fs/promises"
const THU_MUC = "1xqsO6f3_eVQYjTyVWKItE5gRhA4QUu4L", RA = "app/anh-truong.json"
const chu = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")

export function tach(html) {
  if (!html.includes("flip-entries")) throw new Error("Trang thư mục không đúng dạng, giữ danh sách cũ")
  return html.split('id="entry-').slice(1).map(p => ({
    id: p.slice(0, p.indexOf('"')),
    ten: chu((p.match(/flip-entry-title">([^<]*)</) || [])[1] || ""),
    loai: p.includes("/drive/folders/") ? "thu-muc" : (p.match(/\/type\/(image|video)\//) || [])[1]
  })).filter(x => /^[\w-]{10,}$/.test(x.id) && x.loai)
}

async function doc(id, nhom = "", sau = 0) {
  const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`, { signal: AbortSignal.timeout(30000) })
  if (!r.ok) throw new Error("Google Drive trả lời " + r.status)
  const ra = []
  for (const x of tach(await r.text())) {
    if (x.loai === "thu-muc") { if (sau < 2) ra.push(...await doc(x.id, x.ten, sau + 1)) }
    else ra.push({ id: x.id, ten: x.ten, ...(x.loai === "video" && { video: true }), ...(nhom && { nhom }) })
  }
  return ra
}

if (process.argv[1]?.endsWith("lay-anh.mjs")) {
  const moi = JSON.stringify(await doc(THU_MUC), null, 1) + "\n"
  const cu = await readFile(RA, "utf8").catch(() => "")
  if (moi === cu) console.log("Không có gì mới")
  else { await writeFile(RA, moi); console.log("Đã cập nhật", JSON.parse(moi).length, "tệp") }
}
