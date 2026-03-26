const jobsList = [
  {
    id: 1,
    name: "Quét nhà",
    satus: true,
  },
  {
    id: 2,
    name: "Giặt quần áo",
    satus: false,
  },
  {
    id: 3,
    name: "Lau nhà",
    satus: true,
  },
];

const jobListElement = document.querySelector("#job-list");
const formElement = document.querySelector("#form");
const jobNameElement = document.querySelector("#job-name");

// Render danh sách công việc
const renderJpb = () => {
  let jobHtml = "";
  jobsList.forEach((element) => {
    jobHtml += `
    <li>
        <input ${element.satus ? `checked` : ``} type="checkbox" />
        ${
          element.satus
            ? `<s>${element.name}</s>`
            : `<span>${element.name}</span>`
        }
        
        <button>Sửa</button>
        <button>Xóa</button>
    </li>
        `;
  });

  // gán chuỗi HTML đã chứa dữ liệu vào ul
  jobListElement.innerHTML = jobHtml;
};

// Lắng nghe sự kiện submit form thêm mới công việc
formElement.addEventListener("submit", (event) => {
  // Ngăn chặn sự kiện mặc định của form
  event.preventDefault();

  // 1. Lấy dữ liệu từ input + 2. Validate dữ liệu
  if (jobNameElement.value) {
    // 3. Gom dữ liệu thành 1 đối tượng
    const newJob = {
      id: jobsList.length + 1,
      name: jobNameElement.value,
      status: false,
    };

    // 4. Thêm dữ liệu vào đầu mảng
    jobsList.unshift(newJob);

    // 5. Render lại danh sách mới
    renderJpb();

    // 6. Reser lại form
    jobNameElement.value = "";
  } else {
    alert("Tên công việc không được để trống");
  }
});

renderJpb();
