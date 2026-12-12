# VAID — notes that actually show up 🌸

> Ek mobile-first notes + syllabus portal. Ek banda banata hai, ek banda update karta hai, aur ek banda (tum) padhta hai.
> Koi ministry, koi committee, koi "official notification" nahi. Sirf notes, PDFs aur thodi si chai ☕

**Live site:** https://studyspace011.github.io/vaid/

---

## 1. Ye hai kya?

VAID ek chhoti si **static website** hai jahan UG students apne semester ke hisaab se notes aur syllabus dhoondh sakte hain. Login nahi, signup nahi, "verify your email" nahi. Tap karo, PDF kholo, padho (ya padhne ka natak karo).

**Disclaimer (padh lo, warna bad mein "bataya nahi" mat bolna):**
- Ye ek **personal project** hai. College, university ya kisi sarkari office se iska koi lena-dena nahi.
- Notes student-made hain. Exam mein number kam aaye to VAID zimmedar nahi hai, tumhari neend zimmedar hai.
- Sirf wahi PDFs upload karo jo **tumhare apne hain** ya jinko share karne ki permission hai. Kisi ki kitaab scan karke daalne se pehle ek baar sochna.

---

## 2. Features (sab asli hain, koi "coming soon" nahi... zyada nahi)

| Feature | Matlab |
|---|---|
| **Semester → Stream → Course → Department → Paper** | 8 semester, 3 streams (B.A., B.Sc., B.Com.), phir MJC / MIC / MDC / Other. Breadcrumbs aur back button saath mein. |
| **View + Download** | Har paper ke Syllabus aur Notes, dono ke alag View aur Download buttons. |
| **Real file check** | Site khud check karti hai ki PDF sach mein repo mein hai ya nahi. Nahi hai to "not up yet 😭" dikhata hai, jhooti "Notes ready" nahi. |
| **Department counts** | Department card pe "N papers · K with notes", taaki pata chale kahan kitna maal hai. |
| **NEW tag** | Naya paper upload karo, 14 din tak dhadakta hua NEW tag. Attention seeker, but make it useful. |
| **Saved** | ☆ dabao aur paper tumhare phone mein save. |
| **Recent** | Last 5 papers jo tumne khole. Tumhari history, tumhara drama. |
| **Ask** | Notes nahi mile? Ask dabao, ready message email se mujhe bhej do. |
| **Home hero card** | Time ke hisaab se greeting, 🔥-streak (lagatar kitne din aaye) aur saved count. |
| **Time-of-day buddy** | Ek chhota SVG buddy jo subah wave karta hai, dopahar likhta hai, shaam ko chai ke saath padhta hai aur raat ko sota hai. Tap karoge to uchhalta hai. Sab code se bana hai, koi image nahi. |
| **Animations** | Splash, slide transitions, tap ripple, save star ka pop, blob background. "Reduce motion" on hai to sab shaant. |

**Time slots:** subah 5-12 · dopahar 12-5 · shaam 5-10 · raat 10-5.
**Secret:** header ke logo ko 5 baar tap karo. Main bataunga nahi ki kya hoga. (Ok, petals udte hain.)

---

## 3. Folder structure

```
vaid/
├─ index.html            ← poori site, ek hi file mein
├─ logo.jpg              ← tumhara logo/photo (na ho to naam ka pehla akshar dikhta hai)
├─ og-preview.png        ← WhatsApp/Telegram pe link share karne par dikhne wali image
├─ data/
│  ├─ ba.json            ← B.A. ke saare papers
│  ├─ bsc.json           ← B.Sc. ke papers
│  ├─ bcom.json          ← B.Com. ke papers
│  └─ common.json        ← AEC / SEC / VAC (sab streams ke liye same)
├─ notes/
│  ├─ eco/mjc-1.pdf      ← notes/<dept>/<code>.pdf
│  ├─ his/mic-1.pdf
│  └─ common/aec-1-hin.pdf
└─ syllabus/
   ├─ eco/mjc-1.pdf      ← syllabus/<dept>/<code>.pdf
   └─ ...
```

Ek hi rule yaad rakho: **`<notes ya syllabus>/<dept ka chhota naam>/<paper code>.pdf`**. Bas.

---

## 4. Data kaise kaam karta hai

Har stream ki ek JSON file hai. Har paper ki ek entry:

```json
{
  "id": "ba-s2-eco-mjc2",
  "sem": 2,
  "dept": "Economics",
  "ab": "eco",
  "type": "MJC",
  "code": "MJC-2",
  "name": "Mathematical Methods in Economics",
  "cr": 0,
  "syl": "syllabus/eco/mjc-2.pdf",
  "notes": "notes/eco/mjc-2.pdf",
  "added": "2026-12-01"
}
```

| Field | Kya hai | Dhyan rakho |
|---|---|---|
| `id` | Paper ki unique pehchaan | **Ek baar likha to kabhi mat badalna.** Students ke Saved/Recent isi pe tike hain. ID badli = favourites gaye. |
| `sem` | Semester number (1-8) | Number hai, text nahi. `2`, `"2"` nahi. |
| `dept` | Department ka poora naam | Isi naam se department list banti hai. `Economics` aur `economics` do alag department ban jayenge. Spelling pe rehem karo. |
| `ab` | Department ka chhota naam | Lowercase, 3 akshar: `eco`, `his`, `pol`, `hin`, `eng`, `urd`... PDF folder isi naam ka hota hai. |
| `type` | Paper ka type | `MJC`, `MIC`, `MDC`, `AEC`, `SEC`, `VAC`, `INT`, `RP` (aur kuch nahi). |
| `code` | Paper code | `MJC-2` jaisa. File name isi se banta hai. |
| `name` | Paper ka naam | Jo students ko dikhega. |
| `cr` | Credits | `0` rakho to dikhega hi nahi. Baad mein bharna ho to bhar dena. |
| `syl` / `notes` | PDF ka path | Neeche padho. |
| `added` | Upload ki date `YYYY-MM-DD` | **Optional.** Likhoge to 14 din tak NEW tag dikhega. |

### `syl` aur `notes` ke options

1. **Seedha path (recommended):** `"notes": "notes/eco/mjc-2.pdf"`. Aage `/` laga hoga to bhi chalega (`/notes/...`), site khud hata deti hai.
2. **Poora link:** `"notes": "https://..."`. Badi file ho ya kahin aur rakhi ho to. Dhyan rahe, ye wali file ki maujoodgi site check nahi kar paegi.
3. **`0` ya `""`:** is paper ke liye ye file nahi hai. Button grey ho jayega.
4. **`1` (shortcut):** site khud path banati hai: `pdfs/<stream>/s<sem>/<ab>-<code>-<notes|syllabus>.pdf`. Bas ek gotcha: code se hi path banta hai, to **AEC-1 (Hindi/English) jaise do papers jinka code same hai unke liye `1` mat use karo**, seedha path likho.

---

## 5. File naming rules (todoge to PDF 404 degi)

1. **Sab lowercase.** GitHub Pages ke liye `Eco.pdf` aur `eco.pdf` do alag file hain. GitHub ko tumhare feelings se koi matlab nahi.
2. **Space nahi.** `mjc 1.pdf` nahi, `mjc-1.pdf`.
3. **Practical jaisi bracket wali cheez** `mjc-4-p.pdf` ban jati hai (`(P)` hataya, `-p` joda).
4. **Hindi / bracket / emoji file name mein nahi.** PDF ka naam bhi professional rakho, tum khud nahi ho.
5. Jo naam `data/*.json` mein likha hai, **exactly wahi** naam file ka hona chahiye. Ek akshar bhi idhar-udhar to site bolegi "not up yet 😭".

---

## 6. Naya paper kaise jodein (5 steps, 2 minute)

1. **PDF ka naam sochlo:** `notes/eco/mjc-5.pdf`.
2. **PDF upload karo:** GitHub repo → `Add file` → `Upload files`. (Folder pehle se hona chahiye, neeche trick hai.)
3. **JSON mein entry jodo:** `data/ba.json` kholo, pencil ✏️ dabao, kisi purani entry ko copy karke `id`, `code`, `name`, paths badlo. **Entries ke beech comma lagana mat bhoolna, aur aakhri entry ke baad comma nahi.** (Ek extra comma poori site tod deta hai. Haan, sach mein.)
4. **`added` daal do:** aaj ki date, NEW tag ke liye.
5. **Commit karo, 1-2 minute ruko, site ko hard refresh karo.**

**Naya folder phone se kaise banayein:** GitHub mein `Add file` → `Create new file`, naam mein likho `notes/eco/.gitkeep` (slash lagate hi folder ban jata hai), commit karo. Phir us folder mein PDFs upload karo.

**Naya department:** bas JSON mein naye `dept` + `ab` wali entries daal do. Site mein department apne aap aa jayega. Code badalne ki zarurat nahi.

---

## 7. Deploy (GitHub Pages)

1. Repo ke saare files push/upload karo.
2. `Settings` → `Pages` → **Source: Deploy from a branch** → branch `main`, folder `/ (root)` → `Save`.
3. 1-2 minute baad link ban jata hai: `https://<username>.github.io/<repo>/`.

**Limits (GitHub ke, mere nahi, mujhe gaali mat do):**
- Browser se upload karne par ek file **25 MB** se chhoti honi chahiye.
- Ek file **100 MB** se badi nahi.
- Repo ko 1 GB ke andar rakho.
- Badi PDF ho to compress kar lo, ya Releases/Drive pe daal ke JSON mein poora link likh do.

---

## 8. Config (apna naam, apna swag)

`index.html` mein `CFG` dhundo:

```js
const CFG = {
  brand: "VAID",
  tagline: "notes that actually show up",
  logo: "logo.jpg",
  email: "studyspace.ba@gmail.com"
};
```

- `brand`: splash aur header mein dikhne wala naam.
- `tagline`: splash ke neeche ki line.
- `logo`: repo mein jis naam se logo rakha hai. File na ho to naam ka pehla akshar dikhega.
- `email`: Ask button ka message isi pe jata hai.

---

## 9. Peeche kya ho raha hai (curious ho to)

- **Static site hai.** Koi server nahi, koi database nahi, koi monthly bill nahi. Ek `index.html` + JSON + PDFs.
- **Jo stream chuni, sirf wahi JSON load hoti hai** (plus `common.json` jab Other subjects khulein). Data bachta hai, students ka bhi aur tumhara bhi.
- **File check:** paper khulte hi site PDF ko `HEAD` request se check karti hai. Agar host HEAD nahi chalne deta to sirf pehla byte maangti hai. Internet gaya to "status unknown 🤷".
- **Saved, Recent aur streak** phone ke browser mein (`localStorage`) rehte hain: `favs`, `vaid_recent`, `vaid_streak`. Matlab:
  - Browser data clear = sab gaya.
  - Naya phone = sab naya.
  - Koi cloud sync nahi. "Cloud" sirf aasmaan mein hota hai yahan.
- **Back button** phone ka bhi chalta hai, kyunki har screen browser history mein judi hai.

---

## 10. Jo features nahi hain (aur kyun)

Ye sab proposal aaye the aur **owner ne reject kar diye**. Committee nahi, bas ek insaan ka mood:

- Search (jyada complex ho jayega)
- Dark mode ("bekar hai")
- PWA / install as app
- Share paper link
- 3D / Waguri wali story (try ki thi, hata di, aage badho)

**Abhi adhoora:** B.Sc. ka **Practical** section. `bsc.json` mein `PRAC` type ki entries pade hain par site abhi unhe dikhati nahi. Jis din chahiye hoga, ek chhoti si GROUPS entry se aa jayega.

---

## 11. Troubleshooting (jahan 90% sawal khatam ho jaate hain)

| Problem | Kaaran | Fix |
|---|---|---|
| **Site khali / "Couldn't load the data 😵"** | JSON mein comma ya bracket galat | JSON ko jsonlint.com mein paste karo, jo line batayega wahi theek karo. |
| **"Not up yet 😭" par file to upload ki hai** | Naam ya folder galat, ya uppercase | JSON ka path aur repo ka path letter-by-letter milao. Lowercase check karo. |
| **PDF khulne par 404** | Upar wahi wali | Same. Sach mein same. |
| **Purani site dikh rahi hai** | Browser cache | Hard refresh. Brave mein tab band karke dobara kholo, ya site data clear karo. |
| **Naya paper nahi dikh raha** | `id` duplicate hai ya `sem`/`stream` galat | Naya `id` unique rakho, aur sahi stream ki file mein daalo. |
| **Department do baar dikh raha hai** | `dept` ki spelling alag | Spelling ek jaisi karo (`Political Science`, `Political science` nahi). |
| **Koi paper kisi semester mein dikh hi nahi raha** | `sem` number nahi, text likha hai | `"sem": 2` likho, `"sem": "2"` nahi. |
| **Saved papers gayab** | Browser data clear hua ya `id` badal di | `id` kabhi mat badlo. Browser ka data wapas nahi aata. |
| **Download ho kar blank file** | Asli file kharab hai | PDF phone mein khol ke check karo. Site PDF ko haath nahi lagati. |

---

## 12. Credits

Banaya gaya: **chaos + caffeine + thodi si zid**.
Contact: **studyspace.ba@gmail.com**

Agar kuch toot jaye, ya koi paper chahiye: site pe **Ask** dabao, ya mail kardo. Bas "urgent" likh ke exam se 1 ghanta pehle mat bhejna. Main bhi insaan hoon. Kabhi kabhi soata bhi hoon.

*made with chaos + caffeine · VAID*
