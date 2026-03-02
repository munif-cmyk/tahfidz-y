// KONFIGURASI - Ganti dengan URL Web App Anda
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxXTXJu1pSErlIWpLSJom1uGhKkhbhlaR5Y-FIARR9jxy_YutO2-IYzGW4Pz_3tnnV6/exec';

let allData = [];

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('formHafalan').addEventListener('submit', handleSubmit);
    document.getElementById('formEdit').addEventListener('submit', handleEdit);
    document.getElementById('filterKelas').addEventListener('change', filterData);
}

// Load Data dari Google Sheets
async function loadData() {
    showLoading(true);
    try {
        const response = await fetch(WEB_APP_URL);
        const result = await response.json();
        
        if (result.status === 'success') {
            allData = result.data;
            renderTable(allData);
            updateStats(allData);
            populateFilterKelas(allData);
            showNotification('Data berhasil dimuat', 'success');
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Gagal memuat data: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Handle Submit Form Tambah
async function handleSubmit(e) {
    e.preventDefault();
    
    const data = {
        nama: document.getElementById('nama').value,
        kelas: document.getElementById('kelas').value,
        surah: document.getElementById('surah').value,
        ayatDari: document.getElementById('ayatDari').value,
        ayatSampai: document.getElementById('ayatSampai').value,
        status: document.getElementById('status').value
    };

    showLoading(true);
    try {
        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify(data)
        });
        const result = await response.json();
        
        if (result.status === 'success') {
            showNotification('Data berhasil disimpan', 'success');
            document.getElementById('formHafalan').reset();
            loadData();
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Gagal menyimpan data: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Render Tabel
function renderTable(data) {
    const tbody = document.getElementById('tabelBody');
    
    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-gray-500">Belum ada data</td></tr>';
        return;
    }

    tbody.innerHTML = data.map((row, index) => `
        <tr class="hover:bg-gray-50">
            <td class="px-4 py-3 text-sm">${formatDate(row.timestamp)}</td>
            <td class="px-4 py-3 font-medium">${row.nama}</td>
            <td class="px-4 py-3">${row.kelas}</td>
            <td class="px-4 py-3">${row.surah}</td>
            <td class="px-4 py-3">${row.ayatDari}-${row.ayatSampai}</td>
            <td class="px-4 py-3">
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${
                    row.status === 'Lancar' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                }">
                    ${row.status}
                </span>
            </td>
            <td class="px-4 py-3 text-center">
                <button onclick="openEditModal(${row.rowIndex})" class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm mr-1">
                    Edit
                </button>
                <button onclick="deleteData(${row.rowIndex})" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm">
                    Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

// Update Dashboard Stats
function updateStats(data) {
    const totalSetoran = data.length;
    const uniqueSantri = new Set(data.map(d => d.nama)).size;
    const totalLancar = data.filter(d => d.status === 'Lancar').length;
    const totalMurajaah = data.filter(d => d.status === 'Murajaah').length;

    document.getElementById('totalSetoran').textContent = totalSetoran;
    document.getElementById('totalSantri').textContent = uniqueSantri;
    document.getElementById('totalLancar').textContent = totalLancar;
    document.getElementById('totalMurajaah').textContent = totalMurajaah;
}

// Populate Filter Kelas
function populateFilterKelas(data) {
    const kelas = [...new Set(data.map(d => d.kelas))].sort();
    const select = document.getElementById('filterKelas');
    
    const currentValue = select.value;
    select.innerHTML = '<option value="">Semua Kelas</option>';
    kelas.forEach(k => {
        select.innerHTML += `<option value="${k}">${k}</option>`;
    });
    select.value = currentValue;
}

// Filter Data
function filterData() {
    const filterKelas = document.getElementById('filterKelas').value;
    
    if (filterKelas === '') {
        renderTable(allData);
    } else {
        const filtered = allData.filter(d => d.kelas === filterKelas);
        renderTable(filtered);
    }
}

// Open Edit Modal
function openEditModal(rowIndex) {
    const data = allData.find(d => d.rowIndex === rowIndex);
    if (!data) return;

    document.getElementById('editRow').value = rowIndex;
    document.getElementById('editNama').value = data.nama;
    document.getElementById('editKelas').value = data.kelas;
    document.getElementById('editSurah').value = data.surah;
    document.getElementById('editAyatDari').value = data.ayatDari;
    document.getElementById('editAyatSampai').value = data.ayatSampai;
    document.getElementById('editStatus').value = data.status;

    document.getElementById('modalEdit').classList.remove('hidden');
}

// Close Modal
function closeModal() {
    document.getElementById('modalEdit').classList.add('hidden');
}

// Handle Edit
async function handleEdit(e) {
    e.preventDefault();
    
    const data = {
        rowIndex: parseInt(document.getElementById('editRow').value),
        nama: document.getElementById('editNama').value,
        kelas: document.getElementById('editKelas').value,
        surah: document.getElementById('editSurah').value,
        ayatDari: document.getElementById('editAyatDari').value,
        ayatSampai: document.getElementById('editAyatSampai').value,
        status: document.getElementById('editStatus').value
    };

    showLoading(true);
    try {
        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify({ action: 'update', ...data })
        });
        const result = await response.json();
        
        if (result.status === 'success') {
            showNotification('Data berhasil diupdate', 'success');
            closeModal();
            loadData();
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Gagal mengupdate data: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Delete Data
async function deleteData(rowIndex) {
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    showLoading(true);
    try {
        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify({ action: 'delete', rowIndex: rowIndex })
        });
        const result = await response.json();
        
        if (result.status === 'success') {
            showNotification('Data berhasil dihapus', 'success');
            loadData();
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('Gagal menghapus data: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Show Loading
function showLoading(show) {
    document.getElementById('loading').classList.toggle('hidden', !show);
}

// Show Notification
function showNotification(message, type) {
    const notif = document.getElementById('notifikasi');
    const icon = document.getElementById('notifIcon');
    const msg = document.getElementById('notifMessage');

    icon.innerHTML = type === 'success' 
        ? '<span class="text-2xl">✅</span>' 
        : '<span class="text-2xl">❌</span>';
    msg.textContent = message;

    notif.classList.remove('hidden');
    setTimeout(() => {
        notif.classList.add('hidden');
    }, 3000);
}

// Format Date
function formatDate(timestamp) {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}
