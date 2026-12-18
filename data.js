const PAKET_DATA = [
  {
    id: 1,
    title: "Paket 1",
    subtitle: "Kabel, VLAN, TTL, Default Route, ACL & VTP Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Perbedaan Straight-Through dan Crossover",
        question: "Jelaskan mengapa kabel straight-through digunakan untuk menghubungkan switch ke PC atau router, sedangkan kabel crossover digunakan untuk menghubungkan perangkat sejenis (seperti switch ke switch atau PC ke PC) pada perangkat lama yang belum mendukung Auto-MDIX!",
        answer: "Pada antarmuka Ethernet (10BASE-T/100BASE-TX), perangkat akhir/routing seperti PC dan router bertindak sebagai MDI/DTE (mengirim/TX pada pin 1–2 dan menerima/RX pada pin 3–6), sedangkan switch/hub bertindak sebagai MDI-X/DCE (RX pada pin 1–2 dan TX pada pin 3–6).\n• Kabel straight-through (urutan pin 1–8 identik di kedua ujung) dipakai untuk perangkat berbeda jenis (PC/router ke switch) karena jalur TX di satu sisi sudah langsung bertemu dengan jalur RX di sisi lawan.\n• Kabel crossover (menukar pin 1–2 dengan pin 3–6) diperlukan untuk menghubungkan perangkat sejenis (PC ke PC atau switch ke switch) yang belum mendukung Auto-MDIX, agar jalur TX tidak bertemu TX melainkan silang ke jalur RX perangkat lawan."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "VLAN Berbasis Port vs MAC Address",
        question: "Sebuah kampus menerapkan VLAN untuk 200 dosen dan staf yang sering berpindah ruang dan membawa laptop. Ada dua usulan: (A) VLAN berbasis port dan (B) VLAN berbasis MAC address. Evaluasi keduanya dari sisi kemudahan konfigurasi, manajemen dan troubleshooting, serta dukungan mobilitas. Putuskan mana yang dipakai, dan jelaskan kapan metode berbasis protokol layak dipertimbangkan.",
        answer: "• Berbasis port: paling banyak digunakan dan sederhana; port bisa ditugaskan individual, per grup, per baris, atau lintas dua switch atau lebih. Kelemahannya: pengguna yang pindah ruang mengikuti VLAN port barunya, sehingga port perlu dikonfigurasi ulang (cukup lewat software tanpa merombak perangkat atau kabel).\n• Berbasis MAC: VLAN mengikuti perangkat, tetapi setiap alamat harus dimasukkan ke switch dan dikonfigurasi satu per satu; jarang diimplementasikan, sulit di-manage dan di-troubleshoot. Untuk 200 pengguna dengan laptop yang berganti-ganti, beban administrasinya besar.\n• Keputusan: port-based sebagai dasar (sederhana dan mudah diaudit) dengan dokumentasi pemetaan port-VLAN; MAC-based hanya untuk sedikit perangkat yang benar-benar bergerak. Berbasis protokol (layer 3/IP) dikonfigurasi seperti MAC tetapi memakai alamat IP dan jarang digunakan."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Nilai TTL Ping Antar-VLAN",
        question: "Mengapa TTL ping antar-VLAN bernilai 127, sedangkan dalam satu VLAN 128?",
        answer: "Pada sistem operasi Windows, nilai awal default TTL (Time To Live) paket ICMP adalah 128. Ketika ping dilakukan dalam satu VLAN (satu subnet), paket hanya diteruskan di Layer 2 oleh switch tanpa melewati perangkat Layer 3 (router), sehingga nilai TTL tidak dikurangi dan tetap terbaca 128. Sebaliknya, ketika ping dilakukan antar-VLAN (beda subnet), paket harus melewati router (1 hop Layer 3) untuk proses routing; setiap kali melewati router, nilai TTL dikurangi 1 (128 - 1 = 127), sehingga hasilnya terbaca 127."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Fungsi & Skenario Default Route",
        question: "Dalam static routing, kita mengenal istilah Default Route atau rute dengan alamat 0.0.0.0/0. Menurut Anda, apa fungsi utama dari default route ini? Lalu, pada skenario atau topologi jaringan seperti apa seorang administrator wajib mengonfigurasi default route dibandingkan membuat rute statis satu per satu?",
        answer: "Fungsi utama default route (0.0.0.0/0) adalah sebagai jalur cadangan terakhir (gateway of last resort) yang digunakan router untuk meneruskan paket ketika alamat IP tujuan tidak cocok dengan rute spesifik mana pun di dalam routing table.\nAdministrator wajib mengonfigurasinya pada:\n• Stub network (jaringan ujung yang hanya memiliki satu jalur keluar menuju router pusat atau ISP), karena seluruh trafik keluar pasti melewati jalur yang sama.\n• Router yang terhubung ke jaringan eksternal/Internet dengan ribuan hingga jutaan prefiks tujuan yang tidak mungkin didaftarkan satu per satu secara statis."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Standard ACL vs Extended ACL",
        question: "Jelaskan perbedaan antara Standard ACL dan Extended ACL pada router Cisco, kemudian tentukan letak pemasangan yang tepat untuk masing-masing jenis beserta alasannya.",
        answer: "• Standard ACL (nomor 1–99 dan 1300–1999): hanya memeriksa dan menyaring paket berdasarkan alamat IP sumber (source IP) saja. Letak pemasangan: sedekat mungkin dengan tujuan (destination), karena Standard ACL tidak memeriksa IP tujuan maupun layanan—jika dipasang dekat sumber, dikhawatirkan akan ikut memblokir akses sumber tersebut ke jaringan lain yang sebenarnya diizinkan.\n• Extended ACL (nomor 100–199 dan 2000–2699): menyaring paket secara detail berdasarkan source IP, destination IP, protokol (IP, TCP, UDP, ICMP), serta nomor port/layanan. Letak pemasangan: sedekat mungkin dengan sumber (source), agar trafik yang dilarang langsung dibuang di titik awal sebelum memakan bandwidth melintasi jaringan."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 3",
        poin: 20,
        title: "Troubleshooting VTP & Inter-VLAN Routing",
        question: "Gilbert menyiapkan jaringan dengan satu router, satu switch utama sebagai VTP server, serta dua switch client untuk Lab AI dan Lab IoT, dengan Ruang Administrasi Nilai terhubung ke switch Lab IoT. Ia membuat VLAN 10 untuk Lab AI, VLAN 20 untuk Lab IoT, dan VLAN 30 untuk Administrasi. Kedua lab harus bisa saling bertukar data, tetapi Administrasi tidak boleh terhubung dengan lab mana pun. Saat diuji, switch Lab AI sudah menerima semua VLAN, sedangkan switch Lab IoT belum menerima satu pun. Teman Gilbert menyarankan membuat subinterface untuk semua VLAN di router dan mengubah switch Lab IoT ke mode transparent. Apakah saran tersebut tepat? Jelaskan alasannya, serta uraikan langkah pemeriksaan dan konfigurasi VTP dan Inter-VLAN Routing yang diperlukan.",
        answer: "• Mengubah switch Lab IoT ke mode Transparent adalah TIDAK TEPAT / SALAH. Switch pada mode transparent tidak menerima maupun menyinkronkan database VLAN dari VTP server. Switch Lab IoT harus tetap berada pada mode VTP Client.\n• Membuat subinterface untuk semua VLAN di router juga TIDAK TEPAT apabila tidak disertai pembatasan akses (ACL). Jika VLAN 30 ikut dibuatkan subinterface routing tanpa filter, router akan meneruskan trafik antara VLAN 10/20 dan VLAN 30.\n\nLangkah Pemeriksaan & Konfigurasi VTP:\n• Periksa link trunk antara switch VTP server dan switch Lab IoT (show interfaces trunk); pastikan switchport mode trunk.\n• Periksa konfigurasi VTP (show vtp status): VTP Domain Name, Password, dan Version sama persis, mode vtp client, serta Configuration Revision Number lebih rendah dari VTP server.\n• Cek show vlan brief, lalu tetapkan port access: Lab IoT ke VLAN 20 dan Administrasi ke VLAN 30.\n\nLangkah Inter-VLAN Routing:\n• Pastikan port switch utama ke router berstatus trunk dan interface fisik router no shutdown.\n• Buat subinterface hanya untuk VLAN 10 dan VLAN 20.\n• Isolasi VLAN 30: jangan buatkan subinterface untuk VLAN 30 (atau jika dibuat untuk manajemen, wajib terapkan Extended ACL yang memblokir trafik dua arah antara VLAN 30 dengan VLAN 10 & 20)."
      }
    ]
  },
  {
    id: 2,
    title: "Paket 2",
    subtitle: "TCP/IPv4, Trunking, VTP, AD & Cable Tester Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Konfigurasi TCP/IPv4 Manual",
        question: "Jelaskan mengapa pada praktikum menggunakan konfigurasi IPv4 manual dalam satu subnet yang sama (seperti 255.255.255.0 dengan format alamat IP praktikum).",
        answer: "Konfigurasi IPv4 manual (static IP) digunakan karena jaringan praktikum awal hanya menghubungkan PC melalui switch tanpa layanan DHCP server, sehingga setiap host harus diberi alamat IP unik secara manual. Penggunaan subnet mask yang sama (misalnya 255.255.255.0 atau /24) dan network ID yang seragam memastikan semua komputer berada dalam satu segmen/broadcast domain yang sama, sehingga dapat langsung saling berkomunikasi (ping dan file sharing) melalui switch di Layer 2 tanpa memerlukan router atau default gateway."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Access Link vs Trunk & IEEE 802.1Q",
        question: "Switch0 dan Switch1 masing-masing punya PC di VLAN 2, 3, dan 4. Kabel antar-switch dicolok ke Fa0/24 kedua switch tanpa konfigurasi apa pun.\n(a) Apa yang terjadi bila PC0 (VLAN 2, Switch0) mem-ping PC8 (VLAN 2, Switch1)?\n(b) Jika kedua port Fa0/24 dijadikan access VLAN 2, apa yang berubah dan masalah baru apa yang muncul?\n(c) Bagaimana trunk menyelesaikannya, dan apa peran IEEE 802.1Q?",
        answer: "(a) Ping gagal. Port Fa0/24 masih berada di VLAN 1 (default), sehingga hanya lalu lintas VLAN 1 yang melintas; broadcast dan frame VLAN 2 tidak sampai ke Switch1.\n(b) Ping PC0 ke PC8 menjadi berhasil, tetapi VLAN 3 dan 4 tetap terputus. Satu access link hanya membawa satu VLAN, sehingga butuh satu kabel dan sepasang port per VLAN dan tidak skalabel.\n(c) Trunk membawa traffic banyak VLAN dalam satu link antar-switch. Frame diberi tag VLAN saat masuk trunk sehingga switch di ujung lain tahu VLAN asalnya; 802.1Q adalah standar IEEE untuk menambahkan dan memproses tag itu. Konfigurasinya: switchport mode trunk pada Fa0/24 kedua switch."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Fungsi & Syarat Sinkronisasi VTP",
        question: "Apa fungsi VTP, dan apa syarat agar switch dapat tersinkron?",
        answer: "VTP (VLAN Trunking Protocol) adalah protokol proprietary Cisco yang berfungsi menyinkronkan dan mendistribusikan database VLAN secara terpusat dari switch VTP Server ke switch VTP Client dalam satu domain manajemen yang sama.\nSyarat agar switch dapat tersinkronisasi:\n• Antar-switch terhubung menggunakan port trunk (802.1Q/ISL).\n• Memiliki VTP Domain Name yang sama persis (case-sensitive).\n• Memiliki VTP Password (jika dikonfigurasi) dan VTP Version yang sama/kompatibel.\n• Mode VTP bukan Transparent (minimal ada satu VTP Server, dan switch penerima berada pada mode Client atau Server).\n• Configuration Revision Number pada switch penerima lebih kecil daripada VTP Server pengirim pembaruan."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Administrative Distance & Failover",
        question: "Bayangkan sebuah router menerima informasi jalur menuju jaringan yang sama dari tiga sumber sekaligus: rute statis standar (AD = 1), protokol OSPF (AD = 110), dan floating static route (AD = 120). Dalam kondisi normal, jalur mana yang dipilih router? Lalu, ceritakan urutan perpindahan jalurnya secara bertahap jika jalur utama tersebut tiba-tiba putus.",
        answer: "Router selalu memilih rute dengan nilai Administrative Distance (AD) terkecil karena dianggap paling tepercaya.\n• Kondisi normal: Router memilih rute statis standar (AD = 1) sebagai jalur utama.\n• Tahap 1 (Jalur utama AD = 1 putus): Rute statis standar ditarik dari routing table, sehingga router langsung beralih memilih jalur OSPF (AD = 110).\n• Tahap 2 (Jalur OSPF AD = 110 juga putus): Ketika jalur OSPF ikut hilang/down, barulah floating static route (AD = 120) aktif dan masuk ke routing table sebagai jalur cadangan terakhir."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Action pada ACL & 'any any'",
        question: "Sebutkan dan jelaskan jenis-jenis action yang digunakan pada baris konfigurasi ACL! Pada konfigurasi ACL terdapat baris permit ip any any dan deny ip any any. Mengapa kata any ditulis dua kali pada kedua baris tersebut? Jelaskan!",
        answer: "• Jenis action pada baris ACL: (1) permit, untuk mengizinkan paket yang memenuhi kriteria agar diteruskan; (2) deny, untuk menolak/membuang paket yang memenuhi kriteria. (Selain itu terdapat remark untuk memberi komentar/catatan dokumentasi).\n• Alasan kata 'any' ditulis dua kali: Pada Extended ACL, format aturan membutuhkan dua parameter alamat, yaitu <source> dan <destination>. Kata any pertama mewakili alamat IP sumber mana pun (0.0.0.0 255.255.255.255), sedangkan kata any kedua mewakili alamat IP tujuan mana pun."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 1",
        poin: 20,
        title: "Anomali Hasil LAN Cable Tester",
        question: "Saat menguji sebuah kabel UTP dengan LAN cable tester, urutan lampu LED pada unit utama menyala 1-2-3-4-5-6-7-8, sedangkan pada unit penerima menyala 3-6-1-4-5-2-7-8. Identifikasilah jenis kabel apa yang sebenarnya teruji, perangkat apa yang tepat dihubungkan dengan kabel tersebut pada perangkat jaringan lama (tanpa Auto-MDIX), dan apa yang terjadi jika kabel ini digunakan untuk menghubungkan PC ke switch jadul!",
        answer: "Lampu menunjukkan pertukaran antara pin 1–2 dan pin 3–6, yang merupakan ciri kabel cross-over (T568A di satu sisi, T568B di sisi lain). Kabel ini tepat untuk menghubungkan dua perangkat setingkat (PC ke PC atau switch ke switch). Jika dipakai menghubungkan PC ke switch jadul (tanpa Auto-MDIX), jalur TX dan RX tidak akan bertemu dengan benar sehingga link tidak akan menyala/terhubung."
      }
    ]
  },
  {
    id: 3,
    title: "Paket 3",
    subtitle: "RJ-45, Broadcast VLAN, ROAS, Drop Packet & ACL Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Konektor RJ-45 dan Diagnostik Fisik",
        question: "Jelaskan fungsi konektor RJ-45 pada kabel twisted pair dan bagaimana cara mengidentifikasi kesalahan pemasangan kabel seperti open, short, atau split pair saat melakukan pengujian fisik menggunakan LAN tester!",
        answer: "Konektor RJ-45 (8P8C) berfungsi sebagai antarmuka mekanis dan elektris yang menghubungkan delapan inti tembaga kabel twisted pair ke port perangkat jaringan (NIC, switch, atau router) sekaligus menjepit jaket luar kabel agar sambungan stabil.\n• Open (putus): LED pada nomor pin tertentu tidak menyala di salah satu atau kedua unit tester.\n• Short (korsleting): Dua atau lebih lampu LED menyala bersamaan atau sangat redup/mati akibat dua inti kabel saling bersentuhan.\n• Split pair / Miswire (tertukar): Urutan nyala LED pada unit penerima tidak sinkron dengan unit utama atau pasangan lilitan terpecah."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "VLAN Mengurangi Traffic Broadcast",
        question: "Mengapa VLAN dapat membantu mengurangi traffic broadcast?",
        answer: "Tanpa VLAN, semua perangkat di switch berada dalam satu broadcast domain, sehingga setiap frame broadcast (misalnya ARP atau DHCP discover) dikirim ke semua perangkat. Dengan VLAN, jaringan dibagi menjadi beberapa broadcast domain yang terpisah. Broadcast dari satu VLAN hanya diteruskan ke port di VLAN yang sama, tidak ke VLAN lain. Hasilnya, jumlah broadcast yang diterima tiap perangkat berkurang, bandwidth lebih efisien, dan performa jaringan meningkat."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Cara Kerja Router-on-a-Stick",
        question: "Bagaimana cara kerja Router-on-a-Stick?",
        answer: "Router-on-a-Stick adalah metode Inter-VLAN Routing yang menggunakan satu interface fisik router yang terhubung ke port trunk switch, lalu interface tersebut dipecah secara logis menjadi beberapa subinterface (satu subinterface per VLAN) dengan enkapsulasi 802.1Q dan IP gateway masing-masing.\nAlur kerjanya: (1) PC di VLAN A mengirim paket ke IP gateway-nya; (2) Switch menambahkan tag 802.1Q VLAN A melalui port trunk menuju router; (3) Router menerima frame di subinterface VLAN A, melepas tag, memeriksa tabel routing dan meneruskannya ke subinterface VLAN B; (4) Router memberi tag 802.1Q VLAN B dan mengirim frame kembali lewat kabel trunk ke switch, lalu ke PC di VLAN B."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Paket Tanpa Rute & Tanpa Default Route",
        question: "Jika sebuah router menerima paket dengan tujuan yang tidak ada di routing table dan tidak ada default route, apa yang terjadi pada paket tersebut?",
        answer: "Paket tersebut akan langsung dibuang (dropped) oleh router karena tidak memiliki informasi jalur penerusan. Bersamaan dengan itu, router pada umumnya mengirimkan pesan balasan ICMP Destination Unreachable (Network/Host Unreachable) kepada host pengirim asal (kecuali pengiriman pesan ICMP tersebut diblokir)."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Numbered ACL vs Named ACL",
        question: "Jelaskan perbedaan numbered ACL dan named ACL! Menurut Anda, mana yang lebih baik digunakan dalam konfigurasi sebuah ACL? Jelaskan alasannya!",
        answer: "• Numbered ACL: diidentifikasi menggunakan kode angka (1–99 untuk Standard, 100–199 untuk Extended), sehingga tujuan/fungsinya tidak langsung terlihat dari penamaannya dan kurang fleksibel untuk penyisipan/penghapusan satu baris.\n• Named ACL: diidentifikasi dengan nama deskriptif (contoh: BLOKIR_WEB_TAMU) dan mendukung pengelolaan per baris (sequence number) untuk menyisipkan, mengedit, atau menghapus aturan tertentu.\nNamed ACL lebih baik digunakan karena lebih mudah dibaca/didokumentasikan (self-documenting) serta jauh lebih fleksibel dan aman saat maintenance."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 5",
        poin: 20,
        title: "Konfigurasi Extended ACL Web & DNS",
        question: "Seorang administrator jaringan ingin memblokir sebuah web server (192.168.1.1/28) terhadap network (192.168.2.0/28), sedangkan pada PC 1 (192.168.1.6/30) ia dapat mengakses server dengan menggunakan konfigurasi web dan dns, sedangkan pada PC 2 (192.168.1.24/30) hanya dapat mengakses konfigurasi DNS. Sebagai seorang administrator, jenis ACL apa yang harus digunakan dan bagaimana urutan aturannya dari atas ke bawah agar ketiga syarat tadi terpenuhi? Dan di mana ACL tersebut sebaiknya dipasang?",
        answer: "Jenis ACL yang digunakan: Extended ACL, karena penyaringan harus memeriksa alamat IP sumber, alamat IP tujuan, protokol (TCP/UDP), dan nomor port layanan (Web HTTP/HTTPS port 80/443 serta DNS port 53). Urutan aturan dari atas ke bawah harus menempatkan aturan spesifik (PC 1 dan PC 2) sebelum aturan blokir umum (network 192.168.2.0/28), lalu ditutup permit ip any any agar trafik lain tidak terkena implicit deny:\n\nip access-list extended FILTER_WEBSERVER\n permit tcp host 192.168.1.6 host 192.168.1.1 eq 80\n permit tcp host 192.168.1.6 host 192.168.1.1 eq 443\n permit udp host 192.168.1.6 host 192.168.1.1 eq 53\n permit udp host 192.168.1.24 host 192.168.1.1 eq 53\n deny ip host 192.168.1.24 host 192.168.1.1\n deny ip 192.168.2.0 0.0.0.15 host 192.168.1.1\n permit ip any any\n\nLokasi pemasangan ACL: Karena menggunakan Extended ACL, secara prinsip dipasang sedekat mungkin dengan sumber (source) secara inbound pada interface yang terhubung ke masing-masing klien agar trafik terlarang langsung dibuang sejak awal; atau apabila seluruh klien melewati satu router yang sama dan ingin disaring di satu titik, dipasang secara outbound (ip access-group FILTER_WEBSERVER out) pada interface router yang mengarah ke web server 192.168.1.1. (Catatan teknis: pada prefix /30, alamat 192.168.1.24 adalah network address dengan host valid .25 dan .26; jika diuji di simulator gunakan IP host validnya atau 192.168.1.24 0.0.0.3.)"
      }
    ]
  },
  {
    id: 4,
    title: "Paket 4",
    subtitle: "Wireshark, VLAN 1, dot1q, Load Balancing & BIDMC Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Analisis Protokol Layer 2 & 3 di Wireshark",
        question: "Jelaskan peran protokol pada Layer 2 (seperti Ethernet dan ARP Request/Reply) serta Layer 3 (seperti IPv4 dan ICMP Echo Request/Echo Reply) yang tertangkap di Wireshark saat melakukan ping antar-komputer yang terhubung melalui switch dalam satu segmen jaringan yang sama.",
        answer: "• Layer 2 (Data Link) – ARP & Ethernet: ARP Request dikirim secara broadcast (ff:ff:ff:ff:ff:ff) untuk menanyakan pemilik IP target, lalu target membalas dengan ARP Reply secara unicast berisi MAC address-nya. Protokol Ethernet membungkus paket ke dalam frame dengan header MAC sumber dan tujuan agar switch dapat meneruskannya.\n• Layer 3 (Network) – IPv4 & ICMP: IPv4 menyediakan pengalamatan logis (source & destination IP) serta field kontrol seperti TTL. ICMP menguji konektivitas melalui pesan Echo Request (Type 8) dan Echo Reply (Type 0)."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "VLAN Default & Keamanan VLAN 1",
        question: "Jelaskan apa yang dimaksud dengan VLAN default. Mengapa VLAN 1 tidak disarankan untuk lalu lintas pengguna?",
        answer: "VLAN default adalah VLAN bawaan switch tempat semua port berada saat pertama kali dinyalakan (pada Cisco adalah VLAN 1, tidak bisa dihapus/diganti namanya). VLAN 1 tidak disarankan untuk lalu lintas pengguna karena alasan keamanan: protokol kontrol seperti CDP, STP, dan VTP secara default berjalan di VLAN 1, dan VLAN 1 juga menjadi native VLAN bawaan sehingga rawan serangan (misalnya VLAN hopping)."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Fungsi Perintah encapsulation dot1q 2",
        question: "Apa fungsi perintah encapsulation dot1q 2?",
        answer: "Perintah encapsulation dot1q 2 pada subinterface router berfungsi mengaktifkan protokol trunking IEEE 802.1Q pada subinterface tersebut dan mengikatnya ke VLAN ID 2. Dengan perintah ini, router dapat mengenali (mendekapsulasi) frame masuk bertag VLAN 2 dari link trunk serta menyisipkan tag VLAN 2 pada frame keluar yang ditujukan ke VLAN 2."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Mekanisme Load Balancing",
        question: "Jelaskan bagaimana cara pembagian beban pada jalur yang sudah dikonfigurasi menggunakan load balancing!",
        answer: "Ketika terdapat lebih dari satu rute menuju tujuan yang sama dengan AD dan metrik identik (ECMP), router membagi beban trafik melalui dua mekanisme:\n• Per-packet load balancing: setiap paket dikirim bergantian secara round-robin ke masing-masing jalur (merata, tapi berisiko paket tiba tidak berurutan).\n• Per-destination / Per-session load balancing (default pada Cisco CEF): router melakukan hashing pada IP sumber–tujuan (atau beserta port), sehingga seluruh paket dalam satu sesi menggunakan jalur yang sama agar urutan terjaga."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Inbound vs Outbound pada ACL",
        question: "Jelaskan perbedaan antara inbound dan outbound pada ACL. Apa dampaknya apabila ACL yang seharusnya diterapkan secara inbound justru diterapkan secara outbound?",
        answer: "• Inbound (in): menyaring paket saat baru masuk ke interface router, sebelum proses pencarian tabel routing.\n• Outbound (out): menyaring paket setelah selesai dirutekan, tepat sebelum dikirim keluar.\nDampak jika keliru: paket dari luar yang seharusnya diblokir di pintu masuk akan tetap masuk dan diproses router menuju jaringan lain. Sebaliknya, trafik dari jaringan internal yang hendak keluar malah terkena filter aturan masuk tersebut, berisiko memutus koneksi yang sah."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 2",
        poin: 20,
        title: "Jaringan Rumah Sakit BIDMC 2002",
        question: "Pada Rabu, 13 November 2002, jaringan BIDMC (Beth Israel Deaconess Medical Center) melambat lalu lumpuh. Pemicunya, seorang peneliti mengunggah beberapa gigabyte data ke aplikasi berbagi berkas medis, dan data itu berputar (loop) di jaringan. Seluruh jaringan memakai switching Layer 2 tanpa routing dan tumbuh dengan menyambung sistem satu per satu; CIO-nya, John Halamka, menyebutnya \"network of extension cords to extension cords\". Spanning Tree hanya menjangkau tujuh hop, sedangkan jaringan PACS (citra medis) berjarak 10 hop dari switch inti.\nDampaknya: laporan lab yang biasanya kurang dari 45 menit memakan hingga 5 jam; IGD dialihkan berjam-jam dan ditutup pukul 15.50–19.50 pada Kamis; rumah sakit beralih ke catatan kertas pada Jumat pukul 10.00. Sekitar 25.000 port harus diaudit. Pemulihan dilakukan dengan memasang router Cisco 6509 antara inti dan PACS lalu membangun inti routing yang redundan; jaringan pulih pada Sabtu malam. Upaya awal pindah ke routing sempat gagal setelah tujuh jam karena masalah VTP. Jaringan baru kembali normal pada Senin siang (18 November 2002).\nPertanyaan: Hubungkan kondisi jaringan BIDMC dengan masalah broadcast domain. Mengapa jaringan Layer 2 yang besar dan datar membuat satu kesalahan berdampak ke seluruh rumah sakit, dan bagaimana VLAN memperkecil dampaknya?",
        answer: "Hub, bridge, dan switch Layer 2 tidak memisahkan broadcast domain; semua perangkat yang tersambung ikut terdampak. Pada jaringan Layer 2 yang berputar (loop), broadcast dan frame yang alamat tujuannya belum dikenal beredar terus karena frame Ethernet tidak punya TTL, sehingga bandwidth dan CPU switch habis di seluruh domain.\nVLAN memecah satu broadcast domain besar menjadi beberapa domain terpisah: broadcast di satu VLAN tidak dikirim ke port VLAN lain, sehingga VLAN lain tidak ikut dibanjiri selama switch-nya sendiri tidak jenuh."
      }
    ]
  },
  {
    id: 5,
    title: "Paket 5",
    subtitle: "T568A/B, Unmanaged Switch, Inter-VLAN, /30 & Load Balancing Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Standar Pengkabelan T568A dan T568B",
        question: "Jelaskan perbedaan urutan susunan warna pin pada standar T568A dan T568B, serta kapan sebuah kabel dikategorikan sebagai kabel straight-through maupun crossover berdasarkan kedua standar tersebut!",
        answer: "• T568A (1–8): Putih-Hijau, Hijau, Putih-Oranye, Biru, Putih-Biru, Oranye, Putih-Cokelat, Cokelat.\n• T568B (1–8): Putih-Oranye, Oranye, Putih-Hijau, Biru, Putih-Biru, Hijau, Putih-Cokelat, Cokelat.\nPerbedaannya pada pertukaran pasangan hijau dan oranye di pin 1, 2, 3, dan 6. Straight-through: kedua ujung memakai standar sama (T568A–T568A atau T568B–T568B). Crossover: satu ujung T568A dan ujung lainnya T568B."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Switch yang Tidak Bisa Diberi VLAN",
        question: "Switch apa yang tidak bisa diberi VLAN?",
        answer: "Unmanaged switch (switch biasa/tidak terkelola). Switch jenis ini tidak punya antarmuka konfigurasi (CLI atau web), sehingga tidak bisa membuat VLAN, mengatur port access atau trunk, dan tidak mendukung 802.1Q. Semua port-nya berada dalam satu broadcast domain."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Troubleshooting Ping Inter-VLAN",
        question: "Ketika saya ingin mengimplementasikan Inter-VLAN Routing, PC sudah berada di VLAN yang benar, tetapi tidak bisa ping ke VLAN lain. Apa yang perlu diperiksa?",
        answer: "• IP dan Default Gateway pada PC: pastikan subnet mask benar dan default gateway mengarah ke IP subinterface router / SVI milik VLAN-nya sendiri.\n• Konfigurasi Port Trunk Switch ke Router: pastikan switchport mode trunk dan VLAN tidak diblokir allowed vlan.\n• Status Interface & Subinterface Router: pastikan interface fisik no shutdown, encapsulation dot1q <vlan-id> tepat, dan IP gateway tidak konflik.\n• Database VLAN & Firewall/ACL: pastikan VLAN aktif (show vlan brief) serta tidak ada Windows Firewall atau ACL yang memblokir ICMP."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Static Routing vs Dynamic Routing",
        question: "Jelaskan perbedaan antara static routing dan dynamic routing! Dalam kondisi jaringan seperti apa static routing lebih tepat digunakan? Berikan alasannya.",
        answer: "• Static routing: rute dimasukkan manual oleh admin, hemat CPU/RAM dan bandwidth, namun tidak otomatis beradaptasi saat link putus.\n• Dynamic routing: router bertukar info topologi otomatis (RIP, OSPF, EIGRP), mampu konvergensi otomatis saat jalur gagal, tapi butuh CPU, memori, dan bandwidth lebih.\nStatic routing lebih tepat pada jaringan kecil/menengah dengan topologi sederhana dan jarang berubah, jaringan stub (satu jalur keluar), jalur point-to-point yang butuh kontrol pasti, atau router berspesifikasi terbatas."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Teknis Subnet Mask Prefix /30",
        question: "Jelaskan secara teknis mengapa subnet mask yang digunakan pada jaringan ber-prefix /30 bernilai 255.255.255.252!",
        answer: "Alamat IPv4 memiliki 32 bit (4 oktet × 8 bit). Prefix /30 berarti 30 bit pertama bernilai biner 1 (bagian network) dan 2 bit tersisa (32 - 30 = 2) bernilai biner 0 (bagian host): 11111111.11111111.11111111.11111100. Tiga oktet pertama bernilai 255.255.255, dan pada oktet keempat 6 bit teratas bernilai 128+64+32+16+8+4 = 252."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 4",
        poin: 20,
        title: "Load Balancing 2 Jalur 20 Mbps (100 GB)",
        question: "Sebuah perusahaan memiliki dua jalur internet dengan bandwidth masing-masing 20 Mbps. Kedua jalur dikonfigurasi menggunakan Load Balancing pada router utama. Jika perusahaan mengirimkan data sebesar 100 GB, jelaskan bagaimana router membagi data tersebut ke kedua jalur dan apakah pembagiannya harus selalu 50:50!",
        answer: "• Cara membagi data: Pada Equal-Cost Load Balancing, jika 100 GB dikirim sebagai satu sesi tunggal pada mode per-session/per-destination (default Cisco CEF), seluruh data akan melewati satu jalur saja (maksimal 20 Mbps) agar urutan paket terjaga. Jika dikirim melalui banyak sesi paralel atau mode per-packet, trafik disebar ke kedua jalur.\n• Apakah harus selalu 50:50? Tidak harus. Pembagian mendekati 50:50 hanya terjadi pada mode per-packet atau banyak sesi paralel yang seimbang. Pada mode per-session, rasio bergantung pada ukuran tiap sesi dan hasil hash (bisa 60:40, 70:30, atau 100:0 untuk satu sesi tunggal)."
      }
    ]
  },
  {
    id: 6,
    title: "Paket 6",
    subtitle: "Kabel, Allowed VLAN, ROAS, Static 2 Arah, Wildcard & Wireshark Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Perbedaan Straight-Through dan Crossover",
        question: "Jelaskan mengapa kabel straight-through digunakan untuk menghubungkan switch ke PC atau router, sedangkan kabel crossover digunakan untuk menghubungkan perangkat sejenis (seperti switch ke switch atau PC ke PC) pada perangkat lama yang belum mendukung Auto-MDIX!",
        answer: "PC dan router bertindak sebagai MDI/DTE (TX pin 1–2, RX pin 3–6), sedangkan switch/hub sebagai MDI-X/DCE (RX pin 1–2, TX pin 3–6). Kabel straight-through dipakai untuk perangkat berbeda jenis karena TX langsung bertemu RX. Kabel crossover (menukar pin 1–2 dengan 3–6) diperlukan untuk perangkat sejenis yang belum mendukung Auto-MDIX agar TX tidak bertemu TX."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Allowed VLAN pada Port Trunk",
        question: "Apa yang dimaksud dengan allowed VLAN pada port trunk dan mengapa perlu dibatasi?",
        answer: "Allowed VLAN adalah daftar VLAN yang diizinkan melewati link trunk (secara default 1–4094). Pembatasan (switchport trunk allowed vlan 10,20,30) perlu dilakukan untuk:\n• Keamanan: VLAN yang tidak diperlukan tidak ikut terbawa ke switch lain.\n• Efisiensi: traffic broadcast dari VLAN yang tidak dipakai di switch tujuan tidak membebani link trunk.\n• Pengelolaan: jaringan lebih rapi."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Cara Kerja Router-on-a-Stick",
        question: "Bagaimana cara kerja Router-on-a-Stick?",
        answer: "Router-on-a-Stick menggunakan satu interface fisik router yang terhubung ke port trunk switch, lalu dipecah secara logis menjadi beberapa subinterface (satu per VLAN) dengan enkapsulasi 802.1Q dan IP gateway masing-masing. Paket dari VLAN A dikirim ke gateway, diberi tag 802.1Q oleh switch ke router, dirutekan ke subinterface VLAN B, diberi tag VLAN B, lalu dikirim kembali lewat trunk yang sama ke switch tujuan."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Static Route Dua Arah",
        question: "Jelaskan mengapa static route harus dikonfigurasi dua arah agar dua jaringan dapat saling berkomunikasi! Apa yang terjadi jika rute hanya dikonfigurasi pada salah satu router?",
        answer: "Komunikasi jaringan berlangsung dua arah (request dan reply), sementara tiap router hanya merutekan berdasarkan tabel routing lokalnya. Jika static route hanya dikonfigurasi pada satu router (misal Router A ke jaringan B), paket permintaan sampai ke jaringan B, tetapi Router B tidak mengenal jalur kembali ke jaringan A sehingga paket balasan dibuang (drop) dan ping gagal (Request Timed Out)."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Wildcard Mask Prefix /30",
        question: "Tentukan wildcard mask untuk prefix /30, lalu jelaskan hubungan wildcard mask dengan subnet mask serta kapan masing-masing digunakan pada konfigurasi router Cisco!",
        answer: "• Wildcard mask prefix /30 adalah 0.0.0.3.\n• Hubungan: Wildcard mask adalah komplemen biner dari subnet mask (255.255.255.255 - 255.255.255.252 = 0.0.0.3). Pada wildcard mask, bit 0 berarti harus cocok persis dan bit 1 berarti diabaikan (don't care).\n• Penggunaan: Subnet mask dipakai pada IP interface (ip address) dan static route (ip route). Wildcard mask dipakai pada ACL (access-list), klausa network OSPF/EIGRP, dan NAT."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 1",
        poin: 20,
        title: "Troubleshooting Paket ICMP & ARP Hilang",
        question: "Saat melakukan capture Wireshark di PC 1 (192.168.1.90) ketika melakukan ping ke PC 2 (192.168.1.19), terlihat bahwa ARP Request dan ARP Reply berhasil terjadi (MAC address PC 2 ditemukan), lalu ICMP Echo Request terkirim dari PC 1, tetapi tidak pernah muncul ICMP Echo Reply di Wireshark (hasil CMD: Request Timed Out). Evaluasilah kondisi jaringan berdasarkan bukti tersebut—apakah masalahnya ada pada kabel UTP/Layer 1 atau pada konfigurasi Layer 3/sistem operasi? Jelaskan alasannya!",
        answer: "Kabel UTP (Layer 1) dan komunikasi Layer 2 dipastikan normal, dibuktikan oleh keberhasilan ARP Request dan ARP Reply bolak-balik. Masalahnya ada di level sistem operasi/keamanan pada PC 2 (misalnya Windows Firewall pada PC 2 memblokir paket masuk ICMP Echo Request) atau layanan jaringan di PC 2 tidak merespons ICMP."
      }
    ]
  },
  {
    id: 7,
    title: "Paket 7",
    subtitle: "IPv4, VLAN 1002-1005, VTP, Next-Hop Mati, ACL in/out & Subnetting Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Konfigurasi TCP/IPv4 Manual",
        question: "Jelaskan mengapa pada praktikum menggunakan konfigurasi IPv4 manual dalam satu subnet yang sama (seperti 255.255.255.0 dengan format alamat IP praktikum).",
        answer: "Konfigurasi IPv4 manual (static IP) digunakan karena jaringan praktikum awal hanya menghubungkan PC melalui switch tanpa layanan DHCP server. Penggunaan subnet mask yang sama (/24) dan network ID yang seragam memastikan semua komputer berada dalam satu segmen/broadcast domain yang sama sehingga dapat langsung berkomunikasi di Layer 2 tanpa router."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Perbedaan VLAN 1002–1005 pada Cisco",
        question: "Apa perbedaan VLAN 1002–1005 dengan VLAN lainnya pada Cisco?",
        answer: "VLAN 1002 sampai 1005 adalah VLAN bawaan Cisco yang dicadangkan untuk teknologi lama (FDDI dan Token Ring: fddi-default, token-ring-default, fddinet-default, trnet-default). Perbedaannya:\n• Sudah ada secara default dan tidak bisa dihapus/diubah namanya.\n• Tidak digunakan untuk jaringan Ethernet / port pengguna.\n• Bersama VLAN 1 membentuk 5 VLAN default di show vlan brief, sedangkan VLAN buatan pengguna (10, 20, dst.) bisa dibuat, diubah, dan dihapus."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Fungsi & Syarat Sinkronisasi VTP",
        question: "Apa fungsi VTP, dan apa syarat agar switch dapat tersinkron?",
        answer: "VTP berfungsi menyinkronkan database VLAN secara terpusat dari VTP Server ke VTP Client. Syarat sinkronisasi: terhubung via trunk, VTP Domain Name sama persis, Password & Version sama, mode bukan Transparent (penerima Client/Server), dan Configuration Revision Number penerima lebih kecil dari Server."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Link Next-Hop Mati pada Static Route",
        question: "Jika link ke next-hop mati, apakah static route otomatis hilang dari routing table? Jelaskan!",
        answer: "Tergantung kondisi interface lokal router:\n• Otomatis hilang: jika link yang mati terhubung langsung ke interface fisik router lokal sehingga status interface menjadi down/down, router menghapus static route dari routing table.\n• Tidak otomatis hilang: jika router terhubung melalui switch (multi-access) sehingga interface lokal tetap up meskipun router next-hop mati, router tidak mendeteksi kegagalan tanpa fitur tracking (seperti IP SLA) dan paket tetap dikirim ke jalur mati (blackhole)."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Parameter in vs out pada ACL",
        question: "Jelaskan perbedaan cara kerja router saat ACL diterapkan dengan parameter in (ip access-group 110 in) dan parameter out (ip access-group 110 out) pada sebuah interface!",
        answer: "• ip access-group 110 in: saat paket masuk melalui interface, router langsung mencocokkan header paket dengan ACL 110 sebelum melakukan lookup routing table.\n• ip access-group 110 out: paket masuk melewati proses routing terlebih dahulu untuk menentukan interface keluar, lalu tepat sebelum ditransmisikan keluar, router memeriksanya terhadap ACL 110."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 5",
        poin: 20,
        title: "Subnetting Warnet 25 PC (4 Ruangan)",
        question: "Seorang praktikan ingin membangun sebuah warnet dengan 25 unit komputer yang akan dibagi menjadi empat ruangan, yaitu VIP, Reguler, Gaming, dan Administrasi. Praktikan tersebut mendapatkan alokasi IP address 192.168.25.0/24. Jika kamu berada di posisi praktikan tersebut, berapakah jumlah subnet yang akan terbentuk dan prefix berapa yang sebaiknya digunakan agar pengalamatan IP address lebih efisien? Kemudian, tentukan jumlah host yang dapat digunakan pada setiap subnet serta network address dari masing-masing subnet!",
        answer: "• Prefix & Jumlah Subnet: Untuk membagi 192.168.25.0/24 menjadi 4 ruangan secara merata (FLSM), dipinjam 2 bit host (2^2 = 4 subnet), sehingga digunakan prefix /26 (255.255.255.192). Terbentuk 4 subnet.\n• Host Usable per Subnet: 2^6 - 2 = 62 host usable.\n• Network Address (blok 64):\n  (1) VIP: 192.168.25.0/26 (.1–.62)\n  (2) Reguler: 192.168.25.64/26 (.65–.126)\n  (3) Gaming: 192.168.25.128/26 (.129–.190)\n  (4) Administrasi: 192.168.25.192/26 (.193–.254)\n(Catatan: jika efisiensi diukur dari minimalnya sisa IP untuk ~6–7 PC/ruang, bisa juga /28 dengan 14 host usable: .0, .16, .32, .48)."
      }
    ]
  },
  {
    id: 8,
    title: "Paket 8",
    subtitle: "Wireshark, Gateway VLAN, dot1q, Traceroute, ACL & Crimping Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Analisis Protokol Layer 2 & 3 di Wireshark",
        question: "Jelaskan peran protokol pada Layer 2 (seperti Ethernet dan ARP Request/Reply) serta Layer 3 (seperti IPv4 dan ICMP Echo Request/Echo Reply) yang tertangkap di Wireshark saat melakukan ping antar-komputer yang terhubung melalui switch dalam satu segmen jaringan yang sama.",
        answer: "• Layer 2 (ARP & Ethernet): ARP Request (broadcast) mencari MAC address pemilik IP target, dibalas ARP Reply (unicast). Ethernet membungkus paket dengan MAC sumber dan tujuan.\n• Layer 3 (IPv4 & ICMP): IPv4 menyediakan pengalamatan logis (source/destination IP) dan TTL. ICMP menguji konektivitas lewat Echo Request (Type 8) dan Echo Reply (Type 0)."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Gateway Berbeda Tiap VLAN",
        question: "Mengapa komunikasi antar-VLAN membutuhkan alamat IP gateway yang berbeda tiap VLAN?",
        answer: "Setiap VLAN adalah broadcast domain terpisah dan memakai subnet IP berbeda. Host hanya bisa menjangkau gateway yang satu subnet dengannya. Oleh karena itu, tiap VLAN butuh gateway (subinterface router atau SVI) dengan IP dari subnet VLAN masing-masing agar perangkat Layer 3 dapat meneruskan paket antar-VLAN."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Fungsi Perintah encapsulation dot1q 2",
        question: "Apa fungsi perintah encapsulation dot1q 2?",
        answer: "Mengaktifkan protokol trunking IEEE 802.1Q pada subinterface router dan mengikatnya ke VLAN ID 2 agar router dapat mendekapsulasi frame bertag VLAN 2 dari trunk dan menyisipkan tag VLAN 2 pada frame keluar."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Mekanisme Traceroute pada Floating Static",
        question: "Jelaskan bagaimana cara untuk mengetahui sebuah paket melewati jalur mana pada saat menguji float static routing! Jelaskan mekanismenya!",
        answer: "Menggunakan perintah traceroute (Cisco/Linux) atau tracert (Windows), selain show ip route.\nMekanismenya: pengirim mengirim paket probe bertahap mulai TTL = 1. Router hop pertama menurunkan TTL menjadi 0, membuang paket, lalu membalas ICMP Time Exceeded berisi IP interface hop tersebut. Pengirim menaikkan TTL (2, 3, dst.) hingga tujuan. Dari deretan IP hop terlihat apakah paket lewat jalur utama atau sudah berpindah ke jalur cadangan."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Fungsi & Urgensi ACL",
        question: "Jelaskan fungsi dari ACL dari sebuah jaringan, serta berikan urgensi kenapa ACL harus diterapkan pada topologi jaringan?",
        answer: "Fungsi ACL adalah penyaringan paket (packet filtering) pada router untuk mengizinkan atau menolak lalu lintas berdasarkan IP, protokol, maupun port, serta mengklasifikasikan trafik untuk NAT/QoS. Urgensinya: tanpa ACL, router meneruskan semua lalu lintas antar-jaringan yang punya rute sehingga segmen sensitif (server/database) dapat diakses bebas oleh tamu, memperbesar risiko kebocoran data dan pemborosan bandwidth."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 1",
        poin: 20,
        title: "Diagnosa Kerusakan Fisik Tanpa Tester",
        question: "Seorang praktikan baru saja selesai melakukan crimping kabel straight-through. Saat diuji ke komputer dan switch, lampu indikator tidak menyala, tetapi praktikan tidak memiliki LAN cable tester di mejanya. Dari pengamatan visual konektor RJ-45, ia melihat jaket karet luar kabel berada 1 cm di luar pangkal konektor dan ujung kabel tembaga berwarna biru tampak sedikit lebih pendek dari ujung lainnya. Evaluasilah kelayakan kabel tersebut berdasarkan standar perakitan di modul dan prediksikan dua risiko kegagalan yang akan muncul jika kabel tetap dipaksakan untuk file sharing!",
        answer: "Kabel tidak layak pakai. Pertama, jaket luar tidak terjepit pengunci konektor RJ-45 sehingga kabel mudah tertarik dan putus kontak (intermittent). Kedua, inti kabel biru tidak mencapai batas maksimal konektor sehingga pin RJ-45 tidak menancap sempurna ke tembaga. Risiko saat file sharing: koneksi terputus di tengah transfer (corrupt file) atau port tidak terdeteksi sama sekali."
      }
    ]
  },
  {
    id: 9,
    title: "Paket 9",
    subtitle: "RJ-45, Port vs MAC VLAN, TTL, Default Route, Implicit Deny & Target Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Konektor RJ-45 dan Diagnostik Fisik",
        question: "Jelaskan fungsi konektor RJ-45 pada kabel twisted pair dan bagaimana cara mengidentifikasi kesalahan pemasangan kabel seperti open, short, atau split pair saat melakukan pengujian fisik menggunakan LAN tester!",
        answer: "Konektor RJ-45 (8P8C) menghubungkan delapan inti tembaga ke port perangkat dan menjepit jaket luar kabel. Open: LED pin tertentu tidak menyala. Short: dua/lebih LED menyala bersamaan atau sangat redup/mati. Split pair/Miswire: urutan nyala LED penerima tidak sinkron dengan unit utama."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "VLAN Berbasis Port vs MAC Address",
        question: "Sebuah kampus menerapkan VLAN untuk 200 dosen dan staf yang sering berpindah ruang dan membawa laptop. Ada dua usulan: (A) VLAN berbasis port dan (B) VLAN berbasis MAC address. Evaluasi keduanya dari sisi kemudahan konfigurasi, manajemen dan troubleshooting, serta dukungan mobilitas. Putuskan mana yang dipakai, dan jelaskan kapan metode berbasis protokol layak dipertimbangkan.",
        answer: "Port-based paling sederhana dan mudah diaudit; kelemahannya pengguna yang pindah ruang mengikuti VLAN port baru. MAC-based mengikuti perangkat tapi sulit di-manage/troubleshoot untuk 200 pengguna. Keputusan: port-based sebagai dasar dengan dokumentasi pemetaan port-VLAN; MAC-based hanya untuk sedikit perangkat bergerak. Berbasis protokol (Layer 3/IP) jarang digunakan."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Nilai TTL Ping Antar-VLAN",
        question: "Mengapa TTL ping antar-VLAN bernilai 127, sedangkan dalam satu VLAN 128?",
        answer: "Default TTL ICMP di Windows adalah 128. Dalam satu VLAN, paket hanya lewat switch (Layer 2) sehingga TTL tetap 128. Antar-VLAN, paket melewati router (1 hop Layer 3) sehingga TTL dikurangi 1 menjadi 127."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Fungsi & Skenario Default Route",
        question: "Dalam static routing, kita mengenal istilah Default Route atau rute dengan alamat 0.0.0.0/0. Menurut Anda, apa fungsi utama dari default route ini? Lalu, pada skenario atau topologi jaringan seperti apa seorang administrator wajib mengonfigurasi default route dibandingkan membuat rute statis satu per satu?",
        answer: "Default route (0.0.0.0/0) berfungsi sebagai gateway of last resort ketika IP tujuan tidak cocok dengan rute spesifik di routing table. Wajib dikonfigurasi pada stub network (satu jalur keluar) dan router yang terhubung ke Internet dengan ribuan/jutaan prefiks."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Implicit Deny pada ACL",
        question: "Jelaskan apa itu implicit deny pada ACL, dan jelaskan kenapa hal tersebut bisa terjadi?",
        answer: "Implicit deny adalah aturan penolakan tersembunyi (deny ip any any) yang otomatis berada di baris paling akhir setiap ACL meskipun tidak ditulis manual. Hal ini terjadi karena ACL bekerja dengan prinsip keamanan default-deny (whitelist): jika paket tidak cocok dengan aturan di atasnya, router menolaknya secara default. Jika hanya ingin memblokir host tertentu, wajib tambahkan permit ip any any di akhir."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 2",
        poin: 20,
        title: "Pembobolan Data Kartu Target 2013",
        question: "Penyerang masuk ke jaringan Target dengan kredensial curian dari kontraktor HVAC (Fazio Mechanical Services) lalu memasang malware di terminal POS kasir (40 juta kartu terdampak). Laporan menyimpulkan Target gagal mengisolasi aset sensitif.\nPertanyaan:\n1. Jelaskan prinsip segmentasi yang dilanggar dalam kasus ini dan kaitkan dengan manfaat keamanan VLAN. Mengapa kredensial vendor yang sah tetap berbahaya?\n2. Manajer berkata, 'Kami sudah memakai VLAN, jadi aman.' Tunjukkan tiga kondisi ketika VLAN yang sudah dibuat tetap gagal melindungi POS, beserta kontrol tambahannya.",
        answer: "1. Prinsip yang dilanggar: isolasi aset sensitif dan least privilege. Manfaat VLAN: membatasi user yang boleh mengakses aplikasi/data tertentu. Kredensial sah berarti penyerang tampil sebagai pengguna tepercaya; hanya segmentasi yang memperkecil dampaknya.\n2. Tiga kondisi VLAN gagal:\n• Port lupa didaftarkan (tetap di VLAN 1) atau port vendor salah masuk VLAN POS -> Kontrol: audit show vlan brief & matikan port tak terpakai.\n• Trunk membawa semua VLAN ke semua switch -> Kontrol: batasi allowed VLAN di trunk.\n• Vendor ditempatkan satu VLAN dengan sistem sensitif -> Kontrol: satu fungsi per VLAN, akun vendor hak minimal, pemantauan log."
      }
    ]
  },
  {
    id: 10,
    title: "Paket 10",
    subtitle: "T568A/B, Allowed VLAN, Inter-VLAN, Drop Packet, ACL & Lab Mini Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Standar Pengkabelan T568A dan T568B",
        question: "Jelaskan perbedaan urutan susunan warna pin pada standar T568A dan T568B, serta kapan sebuah kabel dikategorikan sebagai kabel straight-through maupun crossover berdasarkan kedua standar tersebut!",
        answer: "Perbedaan pada pertukaran pasangan hijau dan oranye di pin 1, 2, 3, 6. Straight-through: kedua ujung sama (T568A–T568A atau T568B–T568B). Crossover: satu ujung T568A dan ujung lainnya T568B."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Allowed VLAN pada Port Trunk",
        question: "Apa yang dimaksud dengan allowed VLAN pada port trunk dan mengapa perlu dibatasi?",
        answer: "Allowed VLAN adalah daftar VLAN yang diizinkan melewati link trunk (default 1–4094). Perlu dibatasi untuk keamanan (VLAN tak perlu tidak terbawa), efisiensi (mengurangi broadcast di trunk), dan pengelolaan jaringan yang lebih rapi."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Troubleshooting Ping Inter-VLAN",
        question: "Ketika saya ingin mengimplementasikan Inter-VLAN Routing, PC sudah berada di VLAN yang benar, tetapi tidak bisa ping ke VLAN lain. Apa yang perlu diperiksa?",
        answer: "• IP & Default Gateway pada PC (harus mengarah ke IP subinterface/SVI VLAN-nya).\n• Port Trunk Switch ke Router (harus mode trunk & VLAN tidak diblokir allowed vlan).\n• Status Interface & Subinterface Router (no shutdown, encapsulation dot1q tepat).\n• Database VLAN aktif (show vlan brief) & Firewall/ACL tidak memblokir ICMP."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Paket Tanpa Rute & Tanpa Default Route",
        question: "Jika sebuah router menerima paket dengan tujuan yang tidak ada di routing table dan tidak ada default route, apa yang terjadi pada paket tersebut?",
        answer: "Paket langsung dibuang (dropped) oleh router dan umumnya router mengirimkan pesan ICMP Destination Unreachable kepada host pengirim."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Standard ACL vs Extended ACL",
        question: "Jelaskan perbedaan antara Standard ACL dan Extended ACL pada router Cisco, kemudian tentukan letak pemasangan yang tepat untuk masing-masing jenis beserta alasannya.",
        answer: "Standard ACL (1–99) hanya menyaring source IP, dipasang dekat destination agar tidak memblokir akses ke jaringan lain. Extended ACL (100–199) menyaring source IP, destination IP, protokol, dan port, dipasang dekat source agar trafik terlarang langsung dibuang sebelum memakan bandwidth."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 1",
        poin: 20,
        title: "Merancang Topologi & Pengalamatan Lab Mini",
        question: "Anda ditugaskan membangun jaringan lokal darurat untuk 4 unit komputer (PC-1 s.d. PC-4) menggunakan 1 buah switch 5-port agar keempatnya dapat saling ping dan berbagi folder Dataset. Buatlah rancangan lengkap yang mencakup: (a) jumlah dan jenis konfigurasi kabel UTP yang harus dibuat, (b) skema IPv4 dan subnet mask untuk keempat PC menggunakan prefiks jaringan dari modul (192.168.1.x), serta (c) langkah verifikasi berurutan dari Layer 1 hingga Layer 3 untuk memastikan sistem siap dipakai!",
        answer: "(a) Membuat 4 kabel straight-through (T568B di kedua ujung) karena seluruh PC terhubung ke switch.\n(b) Contoh IP: 192.168.1.10, 192.168.1.11, 192.168.1.12, 192.168.1.13 dengan subnet mask 255.255.255.0.\n(c) Verifikasi: uji tiap kabel di LAN cable tester (lampu 1–8 sinkron) → colokkan ke switch dan pastikan lampu port menyala → cek konfigurasi IPv4 → lakukan ping silang antar-PC dan pantau ARP/ICMP di Wireshark."
      }
    ]
  },
  {
    id: 11,
    title: "Paket 11",
    subtitle: "Kabel, Gateway VLAN, ROAS, Static/Dynamic, ACL & Wireshark ARP Case",
    questions: [
      {
        no: 1,
        type: "Teori",
        modul: "Modul 1",
        poin: 15,
        title: "Perbedaan Straight-Through dan Crossover",
        question: "Jelaskan mengapa kabel straight-through digunakan untuk menghubungkan switch ke PC atau router, sedangkan kabel crossover digunakan untuk menghubungkan perangkat sejenis (seperti switch ke switch atau PC ke PC) pada perangkat lama yang belum mendukung Auto-MDIX!",
        answer: "PC/router bertindak sebagai MDI/DTE (TX pin 1–2, RX pin 3–6), sedangkan switch/hub sebagai MDI-X/DCE (RX pin 1–2, TX pin 3–6). Straight-through untuk perangkat berbeda jenis; crossover (menukar pin 1–2 dan 3–6) untuk perangkat sejenis tanpa Auto-MDIX agar TX bertemu RX."
      },
      {
        no: 2,
        type: "Teori",
        modul: "Modul 2",
        poin: 15,
        title: "Gateway Berbeda Tiap VLAN",
        question: "Mengapa komunikasi antar-VLAN membutuhkan alamat IP gateway yang berbeda tiap VLAN?",
        answer: "Setiap VLAN adalah broadcast domain dan subnet terpisah. Host hanya bisa menjangkau gateway yang satu subnet dengannya, sehingga tiap VLAN memerlukan IP gateway sendiri pada perangkat Layer 3."
      },
      {
        no: 3,
        type: "Teori",
        modul: "Modul 3",
        poin: 15,
        title: "Cara Kerja Router-on-a-Stick",
        question: "Bagaimana cara kerja Router-on-a-Stick?",
        answer: "Satu interface fisik router terhubung ke port trunk switch dan dipecah menjadi beberapa subinterface 802.1Q (satu per VLAN). Switch memberi tag VLAN ke router, router merutekan antar-subinterface, lalu mengirim kembali dengan tag VLAN tujuan."
      },
      {
        no: 4,
        type: "Teori",
        modul: "Modul 4",
        poin: 15,
        title: "Static Routing vs Dynamic Routing",
        question: "Jelaskan perbedaan antara static routing dan dynamic routing! Dalam kondisi jaringan seperti apa static routing lebih tepat digunakan? Berikan alasannya.",
        answer: "Static routing dikonfigurasi manual (hemat resource, tidak adaptif otomatis), sedangkan dynamic routing bertukar info otomatis (konvergensi otomatis, butuh CPU/RAM lebih). Static tepat untuk jaringan kecil/menengah sederhana, stub network, jalur point-to-point, atau router berspesifikasi terbatas."
      },
      {
        no: 5,
        type: "Teori",
        modul: "Modul 5",
        poin: 15,
        title: "Inbound vs Outbound pada ACL",
        question: "Jelaskan perbedaan antara inbound dan outbound pada ACL. Apa dampaknya apabila ACL yang seharusnya diterapkan secara inbound justru diterapkan secara outbound?",
        answer: "Inbound menyaring paket saat masuk sebelum routing; outbound menyaring setelah routing sebelum keluar. Jika ACL inbound keliru dipasang outbound, paket dari luar yang seharusnya diblokir tetap masuk dan diproses, sementara trafik keluar dari internal berisiko terblokir."
      },
      {
        no: 6,
        type: "Studi Kasus",
        modul: "Modul 1",
        poin: 20,
        title: "Membaca Urutan Kejadian di Wireshark",
        question: "Seorang praktikan menjalankan ping 192.168.1.19 sebanyak dua kali berturut-turut dengan jeda 5 detik, lalu menganalisis hasilnya di Wireshark. Pada ping pertama muncul paket ARP Request (Broadcast) dan ARP Reply (Unicast) sebelum paket ICMP, sedangkan pada ping kedua hanya muncul paket ICMP Request/Reply tanpa ada paket ARP sama sekali. Jelaskan mengapa hal tersebut terjadi!",
        answer: "Pada ping pertama, MAC address 192.168.1.19 belum tersimpan di ARP cache PC pengirim, sehingga ARP melakukan broadcast untuk mencarinya dan menyimpannya ke cache setelah menerima ARP Reply. Pada ping kedua (5 detik kemudian), entri IP-to-MAC masih tersimpan aktif di ARP cache, sehingga sistem langsung membungkus paket ICMP ke dalam frame Ethernet tanpa perlu mengulang proses ARP."
      }
    ]
  }
];
