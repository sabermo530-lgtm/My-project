// ============ الخطوة 2: كلاس Student مع التغليف ============
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // دالة مساعدة خاصة: حارس الأمان للأرقام (0 - 100)
  #validateNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === "") {
      throw new Error(`حقل ${label} فارغ، من فضلك أدخل قيمة.`);
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new Error(`حقل ${label} يجب أن يكون رقمًا.`);
    }
    if (num < 0 || num > 100) {
      throw new Error(`${label} يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (value === null || value === undefined || String(value).trim() === "") {
      throw new Error("اسم الطالب فارغ، من فضلك أدخل الاسم.");
    }
    this.#name = String(value).trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = this.#validateNumber(value, "درجة المادة 1"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = this.#validateNumber(value, "درجة المادة 2"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = this.#validateNumber(value, "درجة المادة 3"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = this.#validateNumber(value, "نسبة الحضور"); }

  // متوسط الدرجات الثلاث
  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// ============ الخطوة 3: التفاعل مع الشاشة ============
const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// تحويل النص لآمن قبل وضعه داخل HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderStudents() {
  studentsBox.innerHTML = studentsList
    .map(
      (s) => `
        <div class="student-item">
          <span>${escapeHTML(s.name)}</span>
          <span class="avg-badge">المتوسط: ${s.average.toFixed(2)}</span>
        </div>`
    )
    .join("");
}

addBtn.onclick = function () {
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    renderStudents();

    errorBox.textContent = "";
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
    nameInput.focus();
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

// ============ الخطوة 4: لجنة الرأفة ============
mercyBtn.onclick = function () {
  // Filter: المتوسط بين 40 و 49
  const struggling = studentsList.filter((s) => s.average >= 40 && s.average <= 49);

  // Map: إضافة 5 درجات رأفة (بدون تعديل الكائنات الأصلية)
  const afterMercy = struggling.map((s) => ({
    name: s.name,
    newAverage: s.average + 5,
  }));

  // Reduce: مجموع المتوسطات الجديدة
  const total = afterMercy.reduce((sum, s) => sum + s.newAverage, 0);

  // منع القسمة على صفر
  const overallAverage = afterMercy.length > 0 ? total / afterMercy.length : 0;

  if (afterMercy.length === 0) {
    reportBox.innerHTML = `<p class="mb-0">لا يوجد طلاب متعثرون (متوسطهم بين 40 و 49) حاليًا.</p>`;
    return;
  }

  reportBox.innerHTML = `
    <p class="mb-2">عدد الطلاب المتعثرين: <strong>${afterMercy.length}</strong></p>
    <ul class="mb-3">
      ${afterMercy
        .map((s) => `<li>${escapeHTML(s.name)} — المتوسط بعد الرأفة: ${s.newAverage.toFixed(2)}</li>`)
        .join("")}
    </ul>
    <p class="report-total mb-0">المتوسط العام بعد الرأفة: ${overallAverage.toFixed(2)}</p>
  `;
};
