<<<<<<< HEAD
-- CREATE TYPE role_user AS ENUM ('admin', 'pegawai', 'keuangan');
CREATE TABLE IF NOT EXISTS users (
=======
CREATE TYPE role_user AS ENUM ('admin', 'pegawai', 'keuangan');
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(150) NOT NULL UNIQUE,
    jabatan VARCHAR(150) NOT NULL,
    password TEXT NOT NULL,
    role role_user NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS spj (
>>>>>>> 487e3ee04e8406b8943994f25ccfb51354f4542b
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(150) NOT NULL UNIQUE,
    jabatan VARCHAR(150) NOT NULL,
    password TEXT NOT NULL,
    role role_user NOT NULL ,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- CREATE TABLE IF NOT EXISTS spj (
--     id SERIAL PRIMARY KEY,
--     jenisSpj VARCHAR (200) NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

CREATE TABLE IF NOT EXISTS monitoring (
    id SERIAL PRIMARY KEY,
    id_user INTEGER NOT NULL,
    nomor VARCHAR (50),
    tanggal DATE,
    id_jenisSpj INTEGER NOT NULL,
    nomor_fp VARCHAR(50),
    tanggal_pengajuan DATE,
    tanggal_diperiksa DATE,
    status_koreksi VARCHAR(50),
    catatan_koreksi TEXT,
    tanggal_diperbaiki DATE,
    tanggal_perbaikan_bendahara DATE,
    tanggal_pembuatan_spp_spm DATE,
    proses_kppn VARCHAR(50),
    tanggal_sp2d DATE,
    catatan_bendahara TEXT,

    CONSTRAINT fk_monitoring_user
    FOREIGN KEY (id_user)
    REFERENCES users(id),

    CONSTRAINT fk_monitoring_spj
    FOREIGN KEY (id_jenisSpj)
    REFERENCES spj(id)
);




