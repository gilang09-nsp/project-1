const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Event saat tombol Tambah diklik
addBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return alert("Isi dulu tugasnya!");

  // Buat elemen list baru
  const li = document.createElement('li');
  li.textContent = text;

  // Buat tombol hapus
  const delBtn = document.createElement('button');
  delBtn.textContent = "Hapus";
  delBtn.style.background = '#f44336';
  delBtn.addEventListener('click', () => li.remove());

  // Gabungkan teks dan tombol hapus ke dalam <li>
  li.appendChild(delBtn);
  taskList.appendChild(li);

  // Reset input
  input.value = "";
});