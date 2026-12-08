// загружаем данные о программе и людях из json
fetch("./data/program.json")
  .then(response => response.json())
  .then(data => {
    const program = data.program;
    const people = data.people;

    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#program-url").href = program.programUrl;

    document.querySelector("#people-list").innerHTML = people
      .map(person => {
        // у студента ссылки на контрольные, у остальных ссылка на страницу
        let links;
        if (person.kr1Url) {
          links = `
            <a href="${person.kr1Url}" target="_blank">Контрольная работа 1</a>
            <a href="${person.kr2Url}" target="_blank">Контрольная работа 2</a>`;
        } else {
          links = `<a href="${person.siteUrl}" target="_blank">Страница на сайте ВШЭ</a>`;
        }

        return `
          <div class="person">
            <img src="${person.photo}" alt="${person.alt}">
            <p class="muted">${person.role}</p>
            <h3>${person.name}</h3>
            <p>${person.note}</p>
            <a href="mailto:${person.email}">${person.email}</a>
            ${links}
          </div>`;
      })
      .join("");
  })
  .catch(error => console.error("Ошибка загрузки данных о программе:", error));
