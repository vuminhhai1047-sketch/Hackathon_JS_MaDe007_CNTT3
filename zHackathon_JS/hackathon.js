let students = [
    { id: "1", name: "Marry", math: 9, literature: 9, english: 9, average: 9 },
    { id: "2", name: "Harry", math: 5, literature: 5, english: 5, average: 5 },
    { id: "3", name: "Henry", math: 7, literature: 7, english: 7, average: 7 },
    { id: "4", name: "John", math: 8, literature: 8, english: 8, average: 8 },
    { id: "5", name: "Jennie", math: 6, literature: 6, english: 6, average: 6 },
];


const display = (s) => {
    return `ID: ${s.id} Name: ${s.name} Math: ${s.math} Literature: ${s.literature} English: ${s.english} Average: ${s.average.toFixed(2)}`;
};


const inputScore = (subject) => {
    const score = +prompt(`Nhập điểm ${subject}:`);
    if (isNaN(score) || score < 0 || score > 10) {
        alert("Điểm phải từ 0 đến 10");
        return null;
    }
    return score;
};


const addStudents = () => {
    const id = prompt("Nhập ID:");
    if (!id || id.trim() === "") return alert("ID không được để trống");

    if (students.find(s => s.id === id))
        return alert("ID đã tồn tại");

    const name = prompt("Nhập tên:");
    if (!name || name.trim() === "")
        return alert("Tên không được để trống");

    const math = inputScore("Toán");
    if (math === null) return;

    const literature = inputScore("Văn");
    if (literature === null) return;

    const english = inputScore("Anh");
    if (english === null) return;

    const average = (math + literature + english) / 3;

    students.push({ id, name, math, literature, english, average });
    alert("Thêm sinh viên thành công!");
};


const deleteStudents = () => {
    const id = prompt("Nhập ID cần xóa:");
    const index = students.findIndex(s => s.id === id);

    if (index === -1)
        return alert("Không tìm thấy ID");

    if (confirm("Bạn có chắc muốn xóa?")) {
        alert(`Đã xóa ${students[index].name}`);
        students.splice(index, 1);
    }
};


const displayStudentList = () => {
    if (students.length === 0)
        return alert("Danh sách rỗng");

    alert(students.map(display).join("\n\n"));
};


const updateStudents = () => {
    const id = prompt("Nhập ID:");
    const student = students.find(s => s.id === id);

    if (!student)
        return alert("Không tìm thấy sinh viên");

    const name = prompt("Nhập tên mới:");
    if (!name || name.trim() === "")
        return alert("Tên không được để trống");

    const math = inputScore("Toán");
    if (math === null) return;

    const literature = inputScore("Văn");
    if (literature === null) return;

    const english = inputScore("Anh");
    if (english === null) return;

    student.name = name;
    student.math = math;
    student.literature = literature;
    student.english = english;
    student.average = (math + literature + english) / 3;

    alert("Cập nhật thành công!");
};


const filterStudents = () => {
    const choice = +prompt(`
1. Tìm theo ID
2. Tìm theo tên
`);

    if (choice === 1) {
        const id = prompt("Nhập ID:");
        const student = students.find(s => s.id === id);

        if (!student) return alert("Không tìm thấy");
        alert(display(student));
    }
    else if (choice === 2) {
        const name = prompt("Nhập tên:");
        const result = students.filter(s => s.name === name);

        if (result.length === 0)
            return alert("Không tìm thấy");

        alert(result.map(display).join("\n\n"));
    }
};


const studentClassification = () => {
    const type = prompt("Nhập Giỏi / Khá / Trung Bình:");

    let result = [];

    if (type === "Giỏi")
        result = students.filter(s => s.average >= 8);
    else if (type === "Khá")
        result = students.filter(s => s.average >= 6.5 && s.average < 8);
    else if (type === "Trung Bình")
        result = students.filter(s => s.average < 6.5);
    else
        return alert("Nhập sai");

    if (result.length === 0)
        return alert("Không có sinh viên phù hợp");

    alert(result.map(display).join("\n\n"));
};


const averageTotal = () => {
    const total = students.reduce((acc, cur) => acc + cur.average, 0);
    const avg = total / students.length;

    alert(`Điểm trung bình lớp: ${avg.toFixed(2)}`);
};


const sortScore = () => {
    const sorted = students.toSorted((a, b) => b.average - a.average);
    alert(sorted.map(display).join("\n\n"));
};


const findScore = () => {
    const min = +prompt("Nhập điểm nhỏ:");
    const max = +prompt("Nhập điểm lớn:");

    if (isNaN(min) || isNaN(max) || max < min)
        return alert("Khoảng điểm không hợp lệ");

    const result = students.filter(s => s.average >= min && s.average <= max);

    if (result.length === 0)
        return alert("Không có sinh viên phù hợp");

    alert(result.map(display).join("\n\n"));
};


let choice;
do {
    choice = +prompt(`
                1. Thêm sinh viên
                2. Xóa sinh viên
                3. Hiển thị danh sách
                4. Cập nhật sinh viên
                5. Tìm sinh viên
                6. Phân loại
                7. Trung bình lớp
                8. Sắp xếp theo điểm
                9. Tìm theo khoảng điểm
                0. Thoát
`);

    switch (choice) {
        case 1: addStudents(); 
            break;
        case 2: deleteStudents(); 
            break;
        case 3: displayStudentList(); 
            break;
        case 4: updateStudents(); 
            break;
        case 5: filterStudents(); 
            break;
        case 6: studentClassification(); 
            break;
        case 7: averageTotal(); 
            break;
        case 8: sortScore(); 
            break;
        case 9: findScore(); 
            break;
        case 0: alert("Thoát chương trình"); 
            break;
        default: alert("Chọn sai chức năng");
    }

} while (choice !== 0);