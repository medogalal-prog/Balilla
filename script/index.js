let rowData = document.getElementById("rowdata");

let products = [
  {
    id: 1,
    name: "بليلة بالأوريو",
    description: "بليلة  مع قطع بسكويت الأوريو وصوص الشوكولاتة",
    price: 55,
    image: "BALILA-Product Images/بليلة بالأوريو.webp",
    category: "بليلة",
    tags: ["أوريو", "شوكولاتة", "لبن"],
  },
  {
    id: 2,
    name: "بليلة بالتفاح والقرفة",
    description: "بليلة دافئة باللبن مع قطع التفاح الطازج ورشة القرفة",
    price: 45,
    image: "BALILA-Product Images/بليلة بالتفاح والقرفة.webp",
    category: "بليلة",
    tags: ["تفاح", "قرفة", "لبن"],
  },
  {
    id: 3,
    name: "بليلة بالتمر",
    description: "بليلة باللبن مع تمر طبيعي طري ومذاق شرقي غني",
    price: 45,
    image: "BALILA-Product Images/بليلة بالتمر.webp",
    category: "بليلة",
    tags: ["تمر", "لبن", "طبيعي"],
  },
  {
    id: 4,
    name: "بليلة بالفستق",
    description: "بليلة كريمية باللبن ومغطاة بحبات الفستق المجروش",
    price: 65,
    image: "BALILA-Product Images/بليلة بالفستق.webp",
    category: "بليلة",
    tags: ["فستق", "لبن", "مكسرات"],
  },
  {
    id: 5,
    name: "بليلة بالكراميل",
    description: "بليلة باللبن مع صوص الكراميل الغني بطعم حلو ومميز",
    price: 55,
    image: "BALILA-Product Images/بليلة بالكراميل.webp",
    category: "بليلة",
    tags: ["كراميل", "لبن", "حلو"],
  },
  {
    id: 6,
    name: "بليلة باللبن والفراولة",
    description: "بليلة باللبن الكريمي مع قطع الفراولة الطازجة",
    price: 50,
    image: "BALILA-Product Images/بليلة باللبن بالفارولة.webp",
    category: "بليلة",
    tags: ["فراولة", "لبن", "فواكه"],
  },
  {
    id: 7,
    name: "بليلة باللبن والمانجو",
    description: "بليلة باللبن مع قطع المانجو وصوص المانجو الطبيعي",
    price: 55,
    image: "BALILA-Product Images/بليلة باللبن بالمانجو.webp",
    category: "بليلة",
    tags: ["مانجو", "لبن", "فواكه"],
  },
  {
    id: 8,
    name: "بليلة بالمكسرات",
    description: "بليلة باللبن ومزيج من المكسرات المتنوعة والمقرمشة",
    price: 60,
    image: "BALILA-Product Images/بليلة باللبن بالمكسرات.webp",
    category: "بليلة",
    tags: ["مكسرات", "لبن", "غني"],
  },
  {
    id: 9,
    name: "بليلة بالموز",
    description: "بليلة باللبن مع شرائح الموز الطازج ومذاق كريمي",
    price: 45,
    image: "BALILA-Product Images/بليلة باللبن بالموز.webp",
    category: "بليلة",
    tags: ["موز", "لبن", "فواكه"],
  },
  {
    id: 10,
    name: "بليلة ميكس فواكه",
    description: "بليلة باللبن مع تشكيلة متنوعة من قطع الفواكه الطازجة",
    price: 60,
    image: "BALILA-Product Images/بليلة باللبن مكس فواكهه.webp",
    category: "بليلة",
    tags: ["فواكه", "لبن", "ميكس"],
  },
  {
    id: 11,
    name: "بليلة باللبن وعسل النحل",
    description: "بليلة باللبن الطبيعي ومحلاة بعسل النحل اللذيذ",
    price: 45,
    image: "BALILA-Product Images/بليلة باللبن و عسل نحل.webp",
    category: "بليلة",
    tags: ["عسل نحل", "لبن", "طبيعي"],
  },

  {
    id: 12,
    name: "بليلة بقطع الكنافة الشرقية",
    description: "بليلة باللبن مع قطع الكنافة الشرقية ومذاقها المميز",
    price: 60,
    image: "BALILA-Product Images/بليلة باللبن و قطع البسبوسة.webp",
    category: "بليلة",
    tags: ["كنافة", "لبن", "شرقي"],
  },
  {
    id: 13,
    name: "بليلة بقطع كنافة نابلسية",
    description: "بليلة باللبن مع قطع الكنافة النابلسية بطعم شرقي غني",
    price: 65,
    image: "BALILA-Product Images/بليلة باللبن و قطع الكنافه النابولسيه.webp",
    category: "بليلة",
    tags: ["كنافة نابلسية", "لبن", "شرقي"],
  },
  {
    id: 14,
    name: "بليلة سادة",
    description: "بليلة تقليدية بطعم القمح اللذيذ ومذاق بسيط أصيل",
    price: 35,
    image: "BALILA-Product Images/بليلة سادة.webp",
    category: "بليلة",
    tags: ["قمح", "تقليدي", "سادة"],
  },

  {
    id: 15,
    name: "بليلة باللبن والشوكولاتة",
    description: "بليلة باللبن مع صوص الشوكولاتة الغني لعشاق الشوكولاتة",
    price: 55,
    image: "BALILA-Product Images/بليلة باللبن والشوكولاتة.webp",
    category: "بليلة",
    tags: ["شوكولاتة", "لبن", "حلو"],
  },
];

function displaydata() {
  let displaydata = "";
  for (let i = 0; i < products.length; i++) {
    displaydata += `
                  <div class="card" data-aos="fade-up">

                    <div class="card-image">
                        <img src="${products[i].image}" alt="بليلة باللبن">
                    </div>

                    <div class="card-content">

                        <span class="id">${products[i].id}</span>

                        <h2>${products[i].name}</h2>

                        <p class="description">${products[i].description}</p>

                        <div class="tags">
                            <span>${products[i].tags[0]}</span>
                            <span>${products[i].tags[1]}</span>
                            <span>${products[i].tags[2]}</span>
                        </div>

                        <div class="card-footer">

                            <div class="price-info">
                                <span class="price-label">السعر</span>

                                <h3>
                                    ${products[i].price}
                                    <small>جنيه</small>
                                </h3>
                            </div>

                            <button class="order-btn">
                                اطلب الآن
                            </button>

                        </div>

                    </div>

                </div>
  `;
  }
  rowData.innerHTML = displaydata;
}
displaydata();
function searchinput(value) {
  let displaydata = "";
  for (let i = 0; i < products.length; i++) {
    if (products[i].name.includes(value)) {
      displaydata += `
                  <div class="card">

                    <div class="card-image">
                        <img src="${products[i].image}" alt="بليلة باللبن">
                    </div>

                    <div class="card-content">

                        <span class="id">${products[i].id}</span>

                        <h2>${products[i].name}</h2>

                        <p class="description">${products[i].description}</p>

                        <div class="tags">
                            <span>${products[i].tags[0]}</span>
                            <span>${products[i].tags[1]}</span>
                            <span>${products[i].tags[2]}</span>
                        </div>

                        <div class="card-footer">

                            <div class="price-info">
                                <span class="price-label">السعر</span>

                                <h3>
                                    ${products[i].price}
                                    <small>جنيه</small>
                                </h3>
                            </div>

                            <button class="order-btn">
                                اطلب الآن
                            </button>

                        </div>

                    </div>

                </div>
  `;
    }
  }
  rowData.innerHTML = displaydata;
}
