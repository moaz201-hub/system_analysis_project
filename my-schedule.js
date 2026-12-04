function updateCount() {
  const count = document.getElementById('scheduleBody').rows.length;
  const badge = document.getElementById('courseCount');

  badge.innerText = `${count} ${count === 1 ? 'مادة مسجلة' : 'مواد مسجلة'}`;

  if (count === 0) {
    document.getElementById('scheduleTable').style.display = 'none';
    document.getElementById('emptyMsg').style.display = 'block';
  }
}

function dropCourse(btn) {
  const row = btn.closest('tr');
  const courseName = row.cells[2].innerText;
  if (confirm(`تأكيد سحب مادة "${courseName}"؟`)) {
    row.remove();
    updateCount();

}
}