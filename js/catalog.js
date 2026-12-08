// загружаем товары из json и выводим карточки на страницу каталога
fetch("./data/catalog.json")
  .then(response => response.json())
  .then(data => {
    console.log(data);

    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="product">
          <img src="${product.img}" alt="${product.title}">
          <h3>${product.title}</h3>
          <p class="muted">${product.size}, сорт ${product.grade}, ${product.thickness}</p>
          <p class="price">от ${product.price} руб. за лист</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <label>Количество листов
            <input type="number" name="amount" value="0" min="0">
          </label>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Ошибка загрузки каталога:", error));
