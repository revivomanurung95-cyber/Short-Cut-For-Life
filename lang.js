/* ID/EN switch + "Learn Tax in English". To add a lesson, add one entry to LESSONS. */
(function () {
'use strict';
let lang = 'id';
try { lang = localStorage.getItem('lt-lang') || 'id'; } catch (e) {}

const b = document.createElement('button');
b.className = 'btn sm';
b.textContent = lang === 'en' ? '🇮🇩 Bahasa Indonesia' : '🇬🇧 English';
b.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:40';
b.onclick = function () {
  if (lang !== 'en' && !confirm('English mode uses Google Translate. Text shown on the page, including data you typed, is sent to Google. Continue?')) return;
  try {
    localStorage.setItem('lt-lang', lang === 'en' ? 'id' : 'en');
    if (lang === 'en') document.cookie = 'googtrans=; path=' + location.pathname + '; max-age=0';
    location.reload();
  }
  catch (e) { alert('Please allow browser storage to change the language.'); }
};
document.body.appendChild(b);
if (lang !== 'en') return;
/* Full-page translation by Google Translate. The hand-written lessons are excluded (notranslate). */
document.cookie = 'googtrans=/id/en; path=' + location.pathname;
const gt = document.createElement('div'); gt.id = 'gt'; gt.hidden = true; document.body.appendChild(gt);
window.gtInit = function () { new google.translate.TranslateElement({ pageLanguage: 'id', includedLanguages: 'en', autoDisplay: false }, 'gt'); };
const sc = document.createElement('script'); sc.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit'; document.body.appendChild(sc);

const T = {
 'Hari ini':'Today','Pelacak lamaran':'Job tracker','Beranda':'Home','Lamaran':'Applications','Papan':'Board','Analisis':'Analytics','Tindak lanjut':'Follow-ups',
 'Keuangan':'Finance','Catat':'Record','Rekap':'Summary','Rencana':'Plans','Dompet':'Wallets','Produktif':'Productivity','Kebiasaan':'Habits','Tugas & catatan':'Tasks & notes','Fokus':'Focus',
 'Belajar':'Learn','Materi harian':'Daily lessons','Modul karier':'Career modules','Belajar pajak':'Learn tax','Akun':'Account','Transfer data':'Data transfer','Pengaturan':'Settings','Lengkap':'Full','Mode cepat':'Quick mode','Kunci':'Lock'
};

/* [title, text, [[English, Indonesian]], question, answer] */
const LESSONS = [
 ['1. Self-assessment',
  'Indonesia uses a self-assessment system. Taxpayers calculate, pay and report their own taxes. Individuals must file the annual tax return by 31 March, and companies usually by 30 April.',
  [['taxpayer','wajib pajak'],['annual tax return','SPT Tahunan'],['to file','melaporkan'],['deadline','batas waktu']],
  'Complete the sentence: “I have to ___ my tax return before the deadline.”', 'file'],
 ['2. Non-taxable income (PTKP)',
  'Part of your income is not taxed. For a single person with no dependants, it is Rp54 million per year. It increases by Rp4.5 million for marriage and for each dependant, up to three dependants.',
  [['income','penghasilan'],['non-taxable','tidak kena pajak'],['dependant','tanggungan'],['single','belum menikah']],
  'What is the amount for a married person with no dependants?', 'Rp58.5 million per year.'],
 ['3. Progressive income tax rates',
  'Individual income tax is progressive. Annual taxable income is taxed in layers: 5% up to Rp60 million, 15% up to Rp250 million, 25% up to Rp500 million, 30% up to Rp5 billion, and 35% above that.',
  [['taxable income','penghasilan kena pajak'],['rate','tarif'],['layer / bracket','lapisan'],['above','di atas']],
  'Taxable income is Rp100 million. How much is the tax?', '5% × Rp60 million + 15% × Rp40 million = Rp9 million.'],
 ['4. Value-added tax (VAT)',
  'VAT is charged on most goods and services. A VAT-registered business collects it from buyers and pays it to the state. It can usually credit the input tax it paid against the output tax it collected.',
  [['value-added tax','Pajak Pertambahan Nilai'],['goods and services','barang dan jasa'],['input tax','Pajak Masukan'],['output tax','Pajak Keluaran']],
  'Output tax is Rp11 million and creditable input tax is Rp8 million. How much is payable?', 'Rp3 million.']
];

const panel = '<section id="enLab" class="card notranslate" style="padding:16px;margin-bottom:16px"><h2>Learn Tax in English</h2><p>Read, learn the words, then answer. The rest of this site is machine-translated.</p>' +
  LESSONS.map(l => '<details style="margin:12px 0"><summary><b>' + l[0] + '</b></summary><p>' + l[1] + '</p><p><b>Vocabulary</b></p><ul>' +
    l[2].map(w => '<li><b>' + w[0] + '</b>: ' + w[1] + '</li>').join('') +
    '</ul><p><b>Practice:</b> ' + l[3] + '</p><details><summary>Show answer</summary><p>' + l[4] + '</p></details></details>').join('') + '</section>';

function apply() {
  document.querySelectorAll('#nav .grp, #nav button span, #syncInfo button, h1, h2, .eyebrow').forEach(el => {
    el.childNodes.forEach(n => {
      const k = n.nodeType === 3 && n.nodeValue.trim();
      if (k && T.hasOwnProperty(k)) n.nodeValue = n.nodeValue.replace(k, T[k]);
    });
  });
  const view = document.getElementById('view'), on = document.querySelector('#nav button[data-v="pajak"].on');
  if (on && view && !document.getElementById('enLab')) view.insertAdjacentHTML('afterbegin', panel);
}
new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
apply();
})();
