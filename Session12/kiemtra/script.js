let students = [
  { id: 1, name: "Nguyen Van A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoang Văn E", score: 3.8, gender: "Nam" },
];

const scoreGender = (stu) => {
  return stu
    .filter((student) => student.gender === "Nữ")
    .sort((a, b) => b.score - a.score);
};

const printScore = (stu) => {
  return stu
    .filter((student) => student.score >= 5)
    .map((students) => students.name);
};

const totalScore = (stu) => {
  let studentBoy = stu.filter((student) => student.gender === "Nam");

  let total = studentBoy.reduce((sum, student) => sum + student.score, 0);
  return (diemTrungBinh = total / studentBoy.length).toFixed(1);
};
console.log("Phân loại và Sắp xếp thành tích nữ:", scoreGender(students));

console.log(
  "Trích xuất danh sách sinh nam viên đạt yêu cầu:",
  printScore(students),
);

console.log("Thống kê điểm trung bình theo nhóm nam:", totalScore(students));
