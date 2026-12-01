/**
 * Google Apps Script Backup & Media Bridge
 * SPMB SMK Kristen Nusantara Kudus (2027/2028)
 *
 * Cara pasang:
 * 1. Buka Google Sheets baru -> Extensions -> Apps Script.
 * 2. Tempel seluruh isi file ini ke Code.gs.
 * 3. Buka Project Settings -> Script Properties, lalu tambahkan:
 *    - SPMB_BASE_URL      : https://spmb-smknus-web.<subdomain>.workers.dev (tanpa garis miring di akhir)
 *    - BACKUP_API_TOKEN   : token acak >= 32 karakter (harus sama persis dengan Secret BACKUP_API_TOKEN di Cloudflare)
 *    - BACKUP_FOLDER_NAME : SPMB_Backup_SMK_Nusantara (opsional)
 *    - SPREADSHEET_ID     : ID Google Sheet (opsional jika script menempel langsung di Sheet)
 * 4. Jalankan fungsi `runScheduledBackup` sekali untuk memberi izin akses Drive & Sheets.
 * 5. Buat Time-driven Trigger pada fungsi `runScheduledBackup` (mis. harian pukul 00:00 WIB).
 * 6. (Opsional) Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone),
 *    lalu simpan URL Web App tersebut ke secret `APPS_SCRIPT_BACKUP_WEBHOOK_URL`
 *    dan/atau `APPS_SCRIPT_MEDIA_URL` di Cloudflare Worker.
 */

function getConfig_() {
  var props = PropertiesService.getScriptProperties();
  return {
    baseUrl: (props.getProperty("SPMB_BASE_URL") || "").replace(/\/+$/, ""),
    token: props.getProperty("BACKUP_API_TOKEN") || "",
    folderName: props.getProperty("BACKUP_FOLDER_NAME") || "SPMB_Backup_SMK_Nusantara",
    spreadsheetId: props.getProperty("SPREADSHEET_ID") || "",
  };
}

function getOrCreateFolder_(name, parentFolder) {
  var root = parentFolder || DriveApp.getRootFolder();
  var folders = root.getFoldersByName(name);
  if (folders.hasNext()) return folders.next();
  return root.createFolder(name);
}

function getTargetSpreadsheet_(cfg) {
  if (cfg.spreadsheetId) {
    return SpreadsheetApp.openById(cfg.spreadsheetId);
  }
  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;

  var folder = getOrCreateFolder_(cfg.folderName);
  var ss = SpreadsheetApp.create("SPMB_SMK_Kristen_Nusantara_Backup");
  var file = DriveApp.getFileById(ss.getId());
  file.moveTo(folder);
  PropertiesService.getScriptProperties().setProperty("SPREADSHEET_ID", ss.getId());
  return ss;
}

function writeTableToSheet_(ss, sheetName, headers, rows) {
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  sheet.clearContents();
  var values = [headers].concat(rows);
  sheet.getRange(1, 1, values.length, headers.length).setValues(values);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  sheet.setFrozenRows(1);
}

function persistSnapshot_(snapshot, checksum, cfg, sourceLabel) {
  var folder = getOrCreateFolder_(cfg.folderName);
  var jsonFolder = getOrCreateFolder_("JSON_Snapshots", folder);
  var stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd_HH-mm-ss");
  var fileName = "spmb-backup-" + stamp + ".json";
  jsonFolder.createFile(fileName, JSON.stringify(snapshot, null, 2), MimeType.PLAIN_TEXT);

  var ss = getTargetSpreadsheet_(cfg);

  // 1. Tab Ringkasan_Backup
  var summarySheet = ss.getSheetByName("Ringkasan_Backup") || ss.insertSheet("Ringkasan_Backup");
  if (summarySheet.getLastRow() === 0) {
    summarySheet.appendRow(["Waktu_WIB", "Sumber", "Checksum_SHA256", "Sekolah_Sosialisasi", "Pendaftar", "Media", "File_Drive"]);
    summarySheet.getRange(1, 1, 1, 7).setFontWeight("bold");
    summarySheet.setFrozenRows(1);
  }
  summarySheet.appendRow([
    stamp,
    sourceLabel,
    checksum || "-",
    (snapshot.sosialisasiSchools || []).length,
    (snapshot.registrations || []).length,
    (snapshot.mediaAssets || []).length,
    fileName,
  ]);

  // 2. Tab Sosialisasi_26_Sekolah
  var schools = snapshot.sosialisasiSchools || [];
  writeTableToSheet_(
    ss,
    "Sosialisasi_26_Sekolah",
    ["No", "Nama_Sekolah", "Kecamatan", "Tim", "Hari_Tanggal", "Jam", "Jumlah_Kelas", "Tempat", "CP_Nama", "CP_HP", "Pendamping", "Status", "Catatan"],
    schools.map(function (s) {
      return [
        s.no,
        s.namaSekolah,
        s.kecamatan,
        "Tim " + s.timPraId,
        s.hariTanggal,
        s.jam,
        s.jumlahKelas,
        s.tempat,
        s.contactPerson ? s.contactPerson.nama : "",
        s.contactPerson ? s.contactPerson.noHp : "",
        (s.petugasPendamping || []).join("; "),
        s.status,
        s.catatan || "",
      ];
    })
  );

  // 3. Tab Pendaftar_SPMB
  var regs = snapshot.registrations || [];
  writeTableToSheet_(
    ss,
    "Pendaftar_SPMB",
    ["No_Daftar", "NISN", "Nama_Lengkap", "Sekolah_Asal", "No_WA", "Pilihan_1", "Pilihan_2", "Jalur", "Verifikasi", "Seleksi", "Tanggal_Daftar"],
    regs.map(function (r) {
      return [
        r.registration_no || "",
        r.nisn || "",
        r.full_name || "",
        r.origin_school || "",
        r.phone_wa || "",
        r.program_choice_1 || "",
        r.program_choice_2 || "",
        r.admission_track || "",
        r.verification_status || "",
        r.selection_status || "",
        r.created_at || "",
      ];
    })
  );

  // 4. Tab Media_Assets
  var media = snapshot.mediaAssets || [];
  writeTableToSheet_(
    ss,
    "Media_Assets",
    ["ID", "Filename", "Mime_Type", "Size_Bytes", "Backend", "R2_Key", "External_URL", "Created_At"],
    media.map(function (m) {
      return [
        m.id || "",
        m.filename || "",
        m.mime_type || "",
        m.size_bytes || 0,
        m.storage_backend || "",
        m.r2_key || "",
        m.external_url || "",
        m.created_at || "",
      ];
    })
  );

  // 5. Tab SiteContent
  var sc = snapshot.siteContent || {};
  writeTableToSheet_(
    ss,
    "SiteContent",
    ["Key", "Value"],
    [
      ["exportedAt", snapshot.exportedAt || ""],
      ["schoolName", sc.school ? sc.school.name : ""],
      ["contentStatus", sc.contentStatus || ""],
      ["admissionsStatus", sc.admissions ? sc.admissions.status : ""],
      ["rawJson", JSON.stringify(sc)],
    ]
  );

  return fileName;
}

/**
 * Jalankan fungsi ini secara berkala via Time-driven Trigger Apps Script.
 */
function runScheduledBackup() {
  var cfg = getConfig_();
  if (!cfg.baseUrl || !cfg.token) {
    throw new Error("Isi Script Properties SPMB_BASE_URL dan BACKUP_API_TOKEN terlebih dahulu.");
  }

  var response = UrlFetchApp.fetch(cfg.baseUrl + "/api/backup/export", {
    method: "get",
    headers: {
      Authorization: "Bearer " + cfg.token,
    },
    muteHttpExceptions: true,
  });

  var code = response.getResponseCode();
  if (code !== 200) {
    throw new Error("Backup gagal HTTP " + code + ": " + response.getContentText());
  }

  var payload = JSON.parse(response.getContentText());
  var savedFile = persistSnapshot_(payload.snapshot, payload.checksum, cfg, "scheduled_pull");
  Logger.log("Backup berhasil: " + savedFile);
  return savedFile;
}

/**
 * Opsional: Web App endpoint untuk push backup instan atau upload media ke Google Drive.
 */
function doPost(e) {
  var cfg = getConfig_();
  try {
    var body = JSON.parse(e.postData.contents || "{}");
    if (!cfg.token || body.token !== cfg.token) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Unauthorized" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (body.action === "backup_snapshot" && body.snapshot) {
      var savedFile = persistSnapshot_(body.snapshot, body.checksum, cfg, "worker_push");
      return ContentService.createTextOutput(JSON.stringify({ ok: true, file: savedFile }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (body.action === "upload_media" && body.dataBase64 && body.filename && body.mimeType) {
      var rootFolder = getOrCreateFolder_(cfg.folderName);
      var mediaFolder = getOrCreateFolder_("Media_Website", rootFolder);
      var decoded = Utilities.base64Decode(body.dataBase64);
      var blob = Utilities.newBlob(decoded, body.mimeType, body.filename);
      var driveFile = mediaFolder.createFile(blob);
      driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      var fileId = driveFile.getId();
      return ContentService.createTextOutput(
        JSON.stringify({
          ok: true,
          id: fileId,
          url: "https://lh3.googleusercontent.com/d/" + encodeURIComponent(fileId),
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Unsupported action" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
