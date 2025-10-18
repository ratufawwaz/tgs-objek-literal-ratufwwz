// ====================================
// TUGAS 4 - OBJECT LITERAL
// ====================================

// Data nilai siswa
let studentsScore = [
  { name: 'Andi', score: 90 },
  { name: 'Rudi', score: 80 },
  { name: 'Dira', score: 100 }
];

// Fungsi untuk mencari nilai tertinggi
function findHighestScore(students) {
  let highest = students[0];

  for (let i = 1; i < students.length; i++) {
    if (students[i].score > highest.score) {
      highest = students[i];
    }
  }

  return highest;
}

// Panggil fungsi dan tampilkan hasil
let topStudent = findHighestScore(studentsScore);

console.log("====================================");
console.log("  HASIL NILAI TERTINGGI SISWA");
console.log("====================================");
console.log(`Nama  : ${topStudent.name}`);
console.log(`Nilai : ${topStudent.score}`);
console.log("====================================");
