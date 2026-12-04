// Materi hafalan. Tambah materi baru: isi satu objek di DECKS.
// nama = judul, tip = catatan, items = [[soal, jawaban], ...] (jawaban berupa teks),
// quiz:false = hanya kartu (tanpa kuis), nosfx:true = soal tidak diberi " = ?"
const RG=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const PR=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
const DECKS=[
{nama:'Pecahan → persen',tip:'Paling sering muncul di soal pecahan dan persentase. Ketik jawaban tanpa tanda %.',
 items:[['1/2','50%'],['1/3','33,33%'],['2/3','66,67%'],['1/4','25%'],['3/4','75%'],['1/5','20%'],['2/5','40%'],['3/5','60%'],['4/5','80%'],['1/6','16,67%'],['5/6','83,33%'],['1/8','12,5%'],['3/8','37,5%'],['5/8','62,5%'],['7/8','87,5%'],['1/10','10%'],['1/12','8,33%'],['1/16','6,25%'],['1/20','5%'],['1/25','4%']]},
{nama:'Kuadrat 11–30',tip:'Kuadrat 1–10 sudah ada di tab Tabel.',items:RG(11,30).map(n=>[n+'²',''+n*n])},
{nama:'Akar kuadrat',tip:'Kebalikan dari kuadrat 11–30.',items:RG(11,30).map(n=>['√'+n*n,''+n])},
{nama:'Pangkat tiga 1–10',items:RG(1,10).map(n=>[n+'³',''+n**3])},
{nama:'Pangkat 2, 3, dan 5',tip:'Penting untuk soal deret angka.',items:[...RG(1,10).map(n=>['2^'+n,''+2**n]),...RG(1,6).map(n=>['3^'+n,''+3**n]),...RG(1,4).map(n=>['5^'+n,''+5**n])]},
{nama:'Bilangan prima sampai 100',tip:'Ada 25 bilangan prima: '+PR.join(', ')+'.',items:PR.slice(0,-1).map((p,i)=>['Prima setelah '+p,''+PR[i+1]])},
{nama:'Faktorial 0–7',tip:'Dipakai untuk permutasi dan kombinasi.',items:RG(0,7).map(n=>[n+'!',''+RG(1,n).reduce((x,y)=>x*y,1)])},
{nama:'Satuan dan konversi',nosfx:true,items:[['1 km = … m','1000'],['1 m = … cm','100'],['1 jam = … menit','60'],['1 jam = … detik','3600'],['1 hari = … jam','24'],['1 ton = … kuintal','10'],['1 kuintal = … kg','100'],['1 ton = … kg','1000'],['1 kg = … gram','1000'],['1 liter = … cm³','1000'],['1 m² = … cm²','10000'],['1 ha = … m²','10000'],['1 lusin = … buah','12'],['1 gross = … buah','144'],['1 kodi = … buah','20'],['1 windu = … tahun','8'],['1 dasawarsa = … tahun','10'],['1 abad = … tahun','100']]},
{nama:'Ciri habis dibagi',quiz:false,items:[['Habis dibagi 2','satuan genap (0, 2, 4, 6, 8)'],['Habis dibagi 3','jumlah semua digit habis dibagi 3'],['Habis dibagi 4','dua digit terakhir habis dibagi 4'],['Habis dibagi 5','satuan 0 atau 5'],['Habis dibagi 6','habis dibagi 2 dan 3'],['Habis dibagi 8','tiga digit terakhir habis dibagi 8'],['Habis dibagi 9','jumlah semua digit habis dibagi 9'],['Habis dibagi 10','satuan 0'],['Habis dibagi 11','selisih jumlah digit posisi ganjil dan genap = 0 atau kelipatan 11']]},
{nama:'Rumus cepat',quiz:false,items:[['a/b ÷ c/d','a/b × d/c'],['Kecepatan','jarak ÷ waktu'],['km/jam → m/detik','× 5/18'],['m/detik → km/jam','× 18/5'],['Naik x%','harga × (100 + x)/100'],['Diskon x%','harga × (100 − x)/100'],['Rata-rata','jumlah data ÷ banyak data'],['Un aritmetika','a + (n − 1) b'],['Sn aritmetika','n/2 × (2a + (n − 1) b)'],['Un geometri','a × r^(n−1)'],['Luas lingkaran','π r²'],['Keliling lingkaran','2 π r'],['Luas segitiga','½ × alas × tinggi'],['Volume tabung','π r² t'],['KPK × FPB','= hasil kali dua bilangan']]}
];
