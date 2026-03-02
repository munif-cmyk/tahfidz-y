// GOOGLE APPS SCRIPT
// Deploy sebagai Web App dengan akses: Anyone

const SHEET_NAME = 'Tahfidz';

// GET - Ambil semua data
function doGet(e) {
  try {
    const sheet = getSheet();
    const data = sheet.getDataRange().getValues();
    
    // Skip header row
    const rows = data.slice(1).map((row, index) => ({
      rowIndex: index + 2, // +2 karena index 0 adalah header dan sheet mulai dari 1
      timestamp: row[0],
      nama: row[1],
      kelas: row[2],
      surah: row[3],
      ayatDari: row[4],
      ayatSampai: row[5],
      status: row[6]
    }));
    
    return createResponse('success', 'Data berhasil diambil', rows);
  } catch (error) {
    return createResponse('error', error.toString());
  }
}

// POST - Tambah, Edit, atau Hapus data
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet();
    
    // Cek action
    if (data.action === 'update') {
      return updateData(sheet, data);
    } else if (data.action === 'delete') {
      return deleteData(sheet, data);
    } else {
      return addData(sheet, data);
    }
  } catch (error) {
    return createResponse('error', error.toString());
  }
}

// Tambah data baru
function addData(sheet, data) {
  const timestamp = new Date();
  const newRow = [
    timestamp,
    data.nama,
    data.kelas,
    data.surah,
    data.ayatDari,
    data.ayatSampai,
    data.status
  ];
  
  sheet.appendRow(newRow);
  return createResponse('success', 'Data berhasil ditambahkan');
}

// Update data
function updateData(sheet, data) {
  const row = data.rowIndex;
  
  sheet.getRange(row, 2).setValue(data.nama);
  sheet.getRange(row, 3).setValue(data.kelas);
  sheet.getRange(row, 4).setValue(data.surah);
  sheet.getRange(row, 5).setValue(data.ayatDari);
  sheet.getRange(row, 6).setValue(data.ayatSampai);
  sheet.getRange(row, 7).setValue(data.status);
  
  return createResponse('success', 'Data berhasil diupdate');
}

// Hapus data
function deleteData(sheet, data) {
  sheet.deleteRow(data.rowIndex);
  return createResponse('success', 'Data berhasil dihapus');
}

// Helper: Get atau buat sheet
function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  // Jika sheet belum ada, buat baru dengan header
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    const headers = ['Timestamp', 'Nama', 'Kelas', 'Surah', 'Ayat Dari', 'Ayat Sampai', 'Status'];
    sheet.appendRow(headers);
    
    // Format header
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#16a34a');
    headerRange.setFontColor('#ffffff');
  }
  
  return sheet;
}

// Helper: Create JSON response
function createResponse(status, message, data = null) {
  const response = {
    status: status,
    message: message
  };
  
  if (data) {
    response.data = data;
  }
  
  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}
