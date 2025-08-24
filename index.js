// دالة لتحويل الحروف لدرجات (GPA scale)
function gradeToPoint(grade) {
    grade = grade.toUpperCase().trim();
    switch(grade){
        case "A": return 4.0;
        case "A-": return 3.7;
        case "B+": return 3.3;
        case "B": return 3.0;
        case "B-": return 2.7;
        case "C+": return 2.3;
        case "C": return 2.0;
        case "C-": return 1.7;
        case "D+": return 1.3;
        case "D": return 1.0;
        case "F": return 0.0;
        default: return NaN;
    }
}

// نسأل عن الجي بي اي القديم وعدد الساعات السابقة
let oldGpa = Number(window.prompt("Enter your previous GPA:"));
let oldHours = Number(window.prompt("Enter total completed credit hours:"));

if(isNaN(oldGpa) || isNaN(oldHours) || oldHours < 0){
    alert("Invalid previous GPA or hours!");
}else{

    // نحسب النقاط القديمة = gpa × الساعات
    let totalPoints = oldGpa * oldHours;
    let totalHours = oldHours;

    // ندخل المواد الجديدة
    while(true){
        let grade = window.prompt("Enter grade for new subject (A, B+, C...) or press Cancel to finish:");

        if(grade === null || grade.trim() === "") break; // يوقف لو المستخدم خلص

        let hours = Number(window.prompt("Enter credit hours for this subject:"));
        let point = gradeToPoint(grade);

        if(isNaN(point) || isNaN(hours) || hours <= 0){
            alert("Invalid input! Please try again.");
            continue;
        }

        totalPoints += point * hours; // نضيف نقاط المادة الجديدة
        totalHours += hours;          // نضيف ساعات المادة
    }

    // لو فيه مواد فعلا
    if(totalHours > 0){
        let newGpa = totalPoints / totalHours;
        alert(`✅ Your new cumulative GPA is: ${newGpa.toFixed(2)}`);
    }else{
        alert("No new subjects entered!");
    }
}
