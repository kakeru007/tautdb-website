export const REPO = 'https://github.com/kakeru007/TautDB';
export const RELEASES = `${REPO}/releases/latest`;
export const VERSION = '1.3.0';
export const TRAKTEER = 'https://trakteer.id/tautDB';
export const SOCIABUZZ = 'https://sociabuzz.com/tautdb/tribe';

export type Lang = 'id' | 'en';

/** Prefix a site-relative path with Astro's base (e.g. GitHub Pages sub-path). */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

const id = {
  meta: {
    title: 'TautDB — Migrasi database tanpa kehilangan satu baris pun',
    description:
      'Studio database desktop open source untuk MariaDB, MySQL, PostgreSQL & SQLite. Migrasi dan upgrade LTS dengan verifikasi checksum CRC32 di setiap kolom dan baris.',
  },
  nav: { how: 'Cara kerja', screens: 'Tangkapan layar', studio: 'Studio', bench: 'Benchmark', security: 'Keamanan', download: 'Unduh', switchLabel: 'EN', switchHref: 'en/' },
  hero: {
    eyebrow: `Open source · macOS & Windows · v${VERSION}`,
    title: 'Pindahkan database.<br/><em>Semua barisnya ikut.</em>',
    sub: 'TautDB adalah studio database desktop dan toolkit migrasi untuk MariaDB, MySQL, PostgreSQL, dan SQLite. Setiap kolom dan baris yang dipindahkan dicek ulang dengan checksum CRC32. Kalau ada yang tidak cocok, semuanya di-rollback.',
    primary: 'Unduh gratis',
    secondary: 'Kode sumber',
    note: 'Rust + Tauri 2 · Apache-2.0 · tanpa Electron',
  },
  xfer: {
    title: 'Transfer · legacy → app',
    source: 'Sumber',
    target: 'Target',
    srcMode: 'snapshot READ ONLY',
    tgtMode: 'STRICT_ALL_TABLES',
    overall: 'Keseluruhan',
    rowsPerSec: 'baris/dtk',
    tables: 'tabel',
    rows: 'baris',
    verified: 'TERVERIFIKASI',
    logPreflight: 'preflight: 0 error · 0 peringatan',
    logSnapshot: 'START TRANSACTION WITH CONSISTENT SNAPSHOT, READ ONLY',
    logBegin: 'target: BEGIN · foreign_key_checks=1 · time_zone=+00:00',
    logCommit: 'COMMIT · semua checksum cocok',
  },
  engines: 'Satu aplikasi untuk empat engine',
  how: {
    kicker: 'Cara kerja transfer',
    title: 'Lima pemeriksaan sebelum Anda boleh bilang “selesai”.',
    lead: 'Tool migrasi massal biasanya diam-diam memotong string, menggeser zona waktu TIMESTAMP, atau meninggalkan separuh data saat error. TautDB menolak jalan pintas itu.',
    steps: [
      {
        name: 'Preflight',
        body: 'Struktur dan isi dicek sebelum ada satu baris pun yang ditulis: NULL ke kolom NOT NULL, string yang kepanjangan, tanggal 0000-00-00, teks ke kolom angka. Temuan level error memblokir eksekusi, dan sebagian besar bisa diperbaiki sekali klik.',
        code: 'preflight → 0 error · 2 peringatan',
      },
      {
        name: 'Snapshot read-only',
        body: 'Sumber dibaca dalam snapshot konsisten yang tidak bisa menulis. Data yang berubah selama transfer tidak mengacaukan hasil.',
        code: 'START TRANSACTION WITH CONSISTENT SNAPSHOT, READ ONLY',
      },
      {
        name: 'Tulis secara ketat',
        body: 'Target memakai STRICT_ALL_TABLES, foreign_key_checks=1, dan UTC, semuanya dalam satu transaksi. Baca keyset per chunk dan batch dibatasi 2 MB agar koneksi tidak macet.',
        code: "SET sql_mode='STRICT_ALL_TABLES', time_zone='+00:00'",
      },
      {
        name: 'Verifikasi CRC32',
        body: 'Jumlah baris serta checksum per kolom dan per baris dihitung dari ekspresi yang sama di kedua sisi. Hasilnya: TERVERIFIKASI, atau Anda tahu persis kolom mana yang berbeda.',
        code: 'src 3fa9c1e0 = tgt 3fa9c1e0 ✓',
      },
      {
        name: 'Laporan',
        body: 'Setiap audit, clone, transfer, ekspor, dan impor menyimpan laporan JSON terstruktur dengan izin berkas 0600.',
        code: 'reports/transfer-2026-12-10T08-14.json',
      },
    ],
    fail: {
      title: 'Kalau gagal di tengah jalan?',
      body: 'ROLLBACK penuh. Target kembali persis seperti sebelumnya. Mode atomik memakai DELETE, bukan TRUNCATE, supaya penghapusan pun bisa dibatalkan.',
    },
  },
  screens: {
    kicker: 'Lihat aplikasinya',
    title: 'Bukan ilustrasi. Ini layar TautDB yang sebenarnya.',
    lead: 'Transfer MariaDB 10.1 → PostgreSQL 17 sebanyak 9.000 baris: petakan kolom, validasi, konfirmasi, lalu verifikasi. Semua gambar memakai database contoh.',
    gifAlt: 'TautDB mentransfer 9.000 baris dari MariaDB 10.1 ke PostgreSQL 17: pemetaan kolom, validasi penuh, dialog konfirmasi, lalu hasil Terverifikasi identik dengan checksum CRC32 per kolom yang cocok',
    window: 'Transfer kustom · MariaDB 10.1 → PostgreSQL 17',
    open: 'Buka ukuran penuh',
    items: [
      { file: 'audit.png', name: 'Audit kesiapan upgrade', alt: 'Audit kesiapan upgrade MariaDB 10.1 ke 11.4: bisa di-upgrade dengan penyesuaian, ringkasan per database, dan daftar temuan' },
      { file: 'query.png', name: 'Editor SQL, mode baca saja', alt: 'Editor SQL menjalankan query GROUP BY dalam mode baca saja dengan grid hasil per kota' },
      { file: 'erd.png', name: 'Diagram ERD', alt: 'Diagram ERD database toko contoh dengan tabel, kunci, relasi foreign key, dan sebuah view' },
    ],
  },
  studio: {
    kicker: 'Untuk kerja harian',
    title: 'Bukan cuma alat migrasi. Studio yang Anda buka setiap pagi.',
    cards: {
      designer: { name: 'DB Designer + tab Data', body: 'Tabel, kolom, indeks, FK, view, dan routine. Edit data langsung di grid. SQL yang Anda lihat di pratinjau adalah SQL yang dijalankan.' },
      editor: { name: 'Editor SQL multi-tab', body: 'Autocomplete skema, formatter (⇧⌘F), DELIMITER dan $$. Mode read-only, transaksi manual, atau auto-commit.' },
      erd: { name: 'Diagram ERD', body: 'Tata letak otomatis berdasarkan FK, notasi crow’s foot, klik untuk menyorot relasi, ekspor SVG. Untuk keempat engine.' },
      provision: { name: 'Provisioner target LTS', body: 'Siapkan server versi baru di Docker, Podman, atau OS native, berdampingan dengan yang lama. Lalu Audit → Clone → Diff.' },
      audit: { name: 'Audit kesiapan upgrade', body: 'MyISAM, tanggal nol, tabel tanpa PK, kata cadangan, DEFINER yatim. Untuk PostgreSQL: ekstensi, collation, tipe yang dihapus.' },
      diff: { name: 'Schema diff & sync', body: 'Bandingkan dua skema dan sinkronkan dalam satu transaksi. Tabel baru dibuat sesuai urutan FK.' },
    },
    extrasTitle: 'Plus hal-hal kecil yang menghemat waktu setiap hari.',
    extras: ['Impor/ekspor CSV & Excel', 'Ekspor .sql / .sql.gz', 'Cari global & monitor server', 'Tunnel OpenSSH', 'Antarmuka ID | EN', 'Auto-updater bertanda tangan'],
  },
  bench: {
    kicker: 'Benchmark yang bisa Anda ulangi',
    title: 'Cepat, padahal setiap baris tetap diperiksa.',
    lead: '50.000 baris per arah, waktu wall-clock end-to-end. Sudah termasuk snapshot, tulis atomik, dan verifikasi checksum CRC32 penuh.',
    modes: { clone: 'Clone DDL + data', direct: 'Transfer langsung', cross: 'Lintas engine' },
    unit: 'baris/dtk',
    env: 'Apple M4 · 16 GB · MariaDB 11.8, MySQL 8.4, PostgreSQL 17 di Kiri v0.3.0 · cargo test --release',
    repro: 'Jalankan sendiri:',
  },
  security: {
    kicker: 'Keamanan',
    title: 'Kredensial produksi Anda tidak pernah disimpan sebagai teks biasa.',
    items: [
      { name: 'Keychain & Credential Manager', body: 'Password database dan passphrase SSH disimpan di brankas OS. Berkas profil dibuat atomik dengan izin 0600 di folder 0700.' },
      { name: 'Kunci Touch ID', body: 'Kunci aplikasi dengan LocalAuthentication, atau password PBKDF2-HMAC-SHA256 (210.000 iterasi). Kuncinya ditegakkan di backend, bukan cuma di UI.' },
      { name: 'Read-only yang benar-benar read-only', body: 'Koneksi bertanda read-only ditolak di backend, bahkan untuk WITH … DELETE atau EXPLAIN ANALYZE DELETE.' },
      { name: 'Konfirmasi di backend', body: 'DROP, TRUNCATE, overwrite, dan impor berisiko butuh flag konfirmasi yang diperiksa server aplikasi, bukan sekadar dialog.' },
      { name: 'Tunnel OpenSSH bawaan', body: 'Private key, password lewat SSH_ASKPASS, atau ssh-agent dan ~/.ssh/config. Askpass aman dari injeksi di Windows dan Unix.' },
      { name: 'Pembaruan bertanda tangan', body: 'Signature Minisign diverifikasi sebelum instalasi. Restart diblokir selama transaksi atau job transfer masih berjalan.' },
    ],
  },
  matrix: {
    kicker: 'Dukungan engine',
    title: 'Apa yang bisa dilakukan, per engine.',
    rows: [
      'Explorer, grid edit & Inspector JSON',
      'Editor SQL, autocomplete & formatter',
      'Transfer & pipeline lintas engine',
      'ERD & ekspor SVG',
      'Audit kesiapan upgrade',
      'Clone database penuh & gabung',
      'DB Designer & editor objek',
      'Schema diff & sync',
    ],
    note: 'Migrasi lintas engine memakai Custom Transfer dan Batch Pipeline ke tabel target yang sudah ada. Clone DDL otomatis untuk MariaDB ↔ MySQL dan PostgreSQL → PostgreSQL.',
  },
  download: {
    title: 'Upgrade berikutnya tidak perlu bikin deg-degan.',
    sub: 'Gratis dan open source di bawah lisensi Apache-2.0.',
    mac: 'macOS',
    macFile: '.dmg · Apple Silicon & Intel (x86_64)',
    win: 'Windows x64',
    winFile: '.exe · .msi',
    source: 'Build dari sumber',
    support: 'TautDB gratis. Dukung pengembangannya, termasuk biaya sertifikat code-signing macOS & Windows.',
    supportTrakteer: 'Trakteer (Indonesia)',
    supportSociabuzz: 'SociaBuzz (internasional)',
  },
  footer: { support: 'Dukung', made: 'Dibuat dengan Rust & Tauri 2.', license: 'Lisensi Apache-2.0', trademark: 'Nama & logo', ai: 'Dibangun dengan bantuan AI', aiHref: '/blob/main/.github/README.id.md#dibangun-dengan-bantuan-ai', changelog: 'Changelog', issues: 'Laporkan masalah' },
};

const en: typeof id = {
  meta: {
    title: 'TautDB — Migrate databases without losing a single row',
    description:
      'Open-source desktop database studio for MariaDB, MySQL, PostgreSQL & SQLite. LTS upgrades and migrations with CRC32 checksum verification of every column and row.',
  },
  nav: { how: 'How it works', screens: 'Screenshots', studio: 'Studio', bench: 'Benchmarks', security: 'Security', download: 'Download', switchLabel: 'ID', switchHref: '' },
  hero: {
    eyebrow: `Open source · macOS & Windows · v${VERSION}`,
    title: 'Move the database.<br/><em>Keep every row.</em>',
    sub: 'TautDB is a desktop database studio and migration toolkit for MariaDB, MySQL, PostgreSQL, and SQLite. Every transferred column and row is re-checked with CRC32 checksums. If anything doesn’t match, the whole job rolls back.',
    primary: 'Download free',
    secondary: 'Source code',
    note: 'Rust + Tauri 2 · Apache-2.0 · no Electron',
  },
  xfer: {
    title: 'Transfer · legacy → app',
    source: 'Source',
    target: 'Target',
    srcMode: 'READ ONLY snapshot',
    tgtMode: 'STRICT_ALL_TABLES',
    overall: 'Overall',
    rowsPerSec: 'rows/s',
    tables: 'tables',
    rows: 'rows',
    verified: 'VERIFIED',
    logPreflight: 'preflight: 0 errors · 0 warnings',
    logSnapshot: 'START TRANSACTION WITH CONSISTENT SNAPSHOT, READ ONLY',
    logBegin: 'target: BEGIN · foreign_key_checks=1 · time_zone=+00:00',
    logCommit: 'COMMIT · all checksums match',
  },
  engines: 'One app, four engines',
  how: {
    kicker: 'How a transfer works',
    title: 'Five checks before you get to say “done”.',
    lead: 'Bulk migration tools tend to truncate strings without telling you, shift TIMESTAMP time zones, or leave half the rows behind on error. TautDB refuses those shortcuts.',
    steps: [
      {
        name: 'Preflight',
        body: 'Structure and content are checked before a single row is written: NULL into NOT NULL, oversized strings, 0000-00-00 dates, text into numeric columns. Error-level findings block execution, and most have a one-click fix.',
        code: 'preflight → 0 errors · 2 warnings',
      },
      {
        name: 'Read-only snapshot',
        body: 'The source is read inside a consistent snapshot that cannot write. Rows that change mid-transfer don’t corrupt the result.',
        code: 'START TRANSACTION WITH CONSISTENT SNAPSHOT, READ ONLY',
      },
      {
        name: 'Strict writes',
        body: 'The target runs STRICT_ALL_TABLES, foreign_key_checks=1, and UTC, all in one transaction. Keyset-chunked reads and batches capped at 2 MB keep the connection from stalling.',
        code: "SET sql_mode='STRICT_ALL_TABLES', time_zone='+00:00'",
      },
      {
        name: 'CRC32 verification',
        body: 'Row counts plus per-column and per-row checksums are computed from the same expression on both sides. You get VERIFIED, or you know exactly which column differs.',
        code: 'src 3fa9c1e0 = tgt 3fa9c1e0 ✓',
      },
      {
        name: 'Report',
        body: 'Every audit, clone, transfer, export, and import saves a structured JSON report with 0600 file permissions.',
        code: 'reports/transfer-2026-12-10T08-14.json',
      },
    ],
    fail: {
      title: 'What if it fails halfway?',
      body: 'Full ROLLBACK. The target goes back exactly as it was. Atomic mode uses DELETE rather than TRUNCATE, so even the delete can be undone.',
    },
  },
  screens: {
    kicker: 'See the app',
    title: 'Not an illustration. These are real TautDB screens.',
    lead: 'A 9,000-row transfer from MariaDB 10.1 to PostgreSQL 17: map columns, validate, confirm, then verify. All images use a sample database.',
    gifAlt: 'TautDB transferring 9,000 rows from MariaDB 10.1 to PostgreSQL 17: column mapping, full validation, confirmation dialog, then a Verified identical result with matching per-column CRC32 checksums',
    window: 'Custom transfer · MariaDB 10.1 → PostgreSQL 17',
    open: 'Open full size',
    items: [
      { file: 'audit.png', name: 'Upgrade readiness audit', alt: 'Upgrade readiness audit from MariaDB 10.1 to 11.4: upgradeable with adjustments, per-database summary, and a list of findings' },
      { file: 'query.png', name: 'SQL editor, read-only mode', alt: 'SQL editor running a read-only GROUP BY query with a results grid per city' },
      { file: 'erd.png', name: 'ERD diagram', alt: 'ERD of a sample shop database with tables, keys, foreign key relations, and a view' },
    ],
  },
  studio: {
    kicker: 'For everyday work',
    title: 'Not just a migration tool. The studio you open every morning.',
    cards: {
      designer: { name: 'DB Designer + Data tab', body: 'Tables, columns, indexes, FKs, views, and routines. Edit data right in the grid. The SQL you preview is the SQL that runs.' },
      editor: { name: 'Multi-tab SQL editor', body: 'Schema autocomplete, formatter (⇧⌘F), DELIMITER and $$. Read-only, manual transaction, or auto-commit modes.' },
      erd: { name: 'ERD diagrams', body: 'Auto-layout by FK, crow’s foot notation, click to highlight relations, SVG export. For all four engines.' },
      provision: { name: 'LTS target provisioner', body: 'Spin up the new version on Docker, Podman, or native OS, side by side with the old one. Then Audit → Clone → Diff.' },
      audit: { name: 'Upgrade readiness audit', body: 'MyISAM, zero dates, tables without a PK, reserved words, orphan DEFINERs. For PostgreSQL: extensions, collations, removed types.' },
      diff: { name: 'Schema diff & sync', body: 'Compare two schemas and sync them in one transaction. New tables are created in FK order.' },
    },
    extrasTitle: 'Plus the small things that save time every day.',
    extras: ['CSV & Excel import/export', '.sql / .sql.gz export', 'Global find & server monitor', 'OpenSSH tunnel', 'ID | EN interface', 'Signed auto-updater'],
  },
  bench: {
    kicker: 'Benchmarks you can rerun',
    title: 'Fast, and every row still gets checked.',
    lead: '50,000 rows per direction, end-to-end wall-clock time. Includes the snapshot, atomic writes, and full CRC32 checksum verification.',
    modes: { clone: 'Clone DDL + data', direct: 'Direct transfer', cross: 'Cross-engine' },
    unit: 'rows/s',
    env: 'Apple M4 · 16 GB · MariaDB 11.8, MySQL 8.4, PostgreSQL 17 on Kiri v0.3.0 · cargo test --release',
    repro: 'Run it yourself:',
  },
  security: {
    kicker: 'Security',
    title: 'Your production credentials are never stored in plain text.',
    items: [
      { name: 'Keychain & Credential Manager', body: 'Database passwords and SSH passphrases live in the OS vault. Profile files are written atomically with 0600 permissions in 0700 folders.' },
      { name: 'Touch ID lock', body: 'Lock the app with LocalAuthentication, or a PBKDF2-HMAC-SHA256 password (210,000 iterations). Enforced in the backend, not just the UI.' },
      { name: 'Read-only that means it', body: 'Connections marked read-only are refused in the backend, even for WITH … DELETE or EXPLAIN ANALYZE DELETE.' },
      { name: 'Backend confirmation gates', body: 'DROP, TRUNCATE, overwrite, and risky imports need confirmation flags checked by the app backend, not just a dialog.' },
      { name: 'Built-in OpenSSH tunnel', body: 'Private key, password via SSH_ASKPASS, or ssh-agent and ~/.ssh/config. Injection-safe askpass on Windows and Unix.' },
      { name: 'Signed updates', body: 'Minisign signatures are verified before install. Restart is blocked while a transaction or transfer job is still running.' },
    ],
  },
  matrix: {
    kicker: 'Engine support',
    title: 'What you can do, per engine.',
    rows: [
      'Explorer, grid edit & JSON Inspector',
      'SQL editor, autocomplete & formatter',
      'Cross-engine transfer & pipelines',
      'ERD & SVG export',
      'Upgrade readiness audit',
      'Full database clone & merge',
      'DB Designer & object editor',
      'Schema diff & sync',
    ],
    note: 'Cross-engine migration uses Custom Transfer and Batch Pipelines into existing target tables. Automated DDL cloning covers MariaDB ↔ MySQL and PostgreSQL → PostgreSQL.',
  },
  download: {
    title: 'Your next upgrade doesn’t have to be nerve-wracking.',
    sub: 'Free and open source under the Apache-2.0 license.',
    mac: 'macOS',
    macFile: '.dmg · Apple Silicon & Intel (x86_64)',
    win: 'Windows x64',
    winFile: '.exe · .msi',
    source: 'Build from source',
    support: 'TautDB is free. Support its development, including macOS & Windows code-signing certificates.',
    supportTrakteer: 'Trakteer (Indonesia)',
    supportSociabuzz: 'SociaBuzz (international)',
  },
  footer: { support: 'Support', made: 'Built with Rust & Tauri 2.', license: 'Apache-2.0 license', trademark: 'Name & logo', ai: 'Built with AI assistance', aiHref: '#built-with-ai-assistance', changelog: 'Changelog', issues: 'Report an issue' },
};

export const dict = { id, en };
export type Dict = typeof id;
