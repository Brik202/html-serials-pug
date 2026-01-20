const serials = [
  { id: 1,  name: "Во все тяжкие (Breaking Bad)", genre: "Криминал", rating: 8.0, status: "Завершён" },
  { id: 2,  name: "Очень странные дела (Stranger Things)", genre: "Фантастика", rating: 8.1, status: "Идёт" },
  { id: 3,  name: "Игра престолов (Game of Thrones)", genre: "Фэнтези", rating: 8.2, status: "Завершён" },
  { id: 4,  name: "Корона (The Crown)", genre: "Драма", rating: 8.3, status: "Завершён" },
  { id: 5,  name: "Тьма (Dark)", genre: "Научная фантастика", rating: 8.4, status: "Завершён" },
  { id: 6,  name: "Шерлок (Sherlock)", genre: "Детектив", rating: 8.0, status: "Завершён" },
  { id: 7,  name: "Настоящий детектив (True Detective)", genre: "Детектив", rating: 8.3, status: "Идёт" },
  { id: 8,  name: "Мандалорец (The Mandalorian)", genre: "Фантастика", rating: 8.1, status: "Идёт" },
  { id: 9,  name: "Ведьмак (The Witcher)", genre: "Фэнтези", rating: 7.7, status: "Идёт" },
  { id: 10, name: "Офис (The Office)", genre: "Комедия", rating: 8.4, status: "Завершён" },
  { id: 11, name: "Друзья (Friends)", genre: "Комедия", rating: 8.9, status: "Завершён" },
  { id: 12, name: "Клиника (Scrubs)", genre: "Комедия", rating: 8.2, status: "Завершён" },
  { id: 13, name: "Доктор Хаус (House M.D.)", genre: "Драма", rating: 8.7, status: "Завершён" },
  { id: 14, name: "Сверхъестественное (Supernatural)", genre: "Фэнтези", rating: 8.0, status: "Завершён" },
  { id: 15, name: "Пацаны (The Boys)", genre: "Фантастика", rating: 8.6, status: "Идёт" },
  { id: 16, name: "Локи (Loki)", genre: "Фантастика", rating: 7.9, status: "Идёт" },
  { id: 17, name: "Ходячие мертвецы (The Walking Dead)", genre: "Драма", rating: 8.0, status: "Завершён" },
  { id: 18, name: "Воображаемая патруль (Doom Patrol)", genre: "Фантастика", rating: 7.8, status: "Идёт" },
  { id: 19, name: "Сопрано (The Sopranos)", genre: "Криминал", rating: 9.0, status: "Завершён" },
  { id: 20, name: "Белый лотос (The White Lotus)", genre: "Драма", rating: 7.6, status: "Идёт" },
  { id: 21, name: "Фарго (Fargo)", genre: "Детектив", rating: 8.4, status: "Идёт" },
  { id: 22, name: "Пикник у висячей скалы (Picnic at Hanging Rock)", genre: "Драма", rating: 7.0, status: "Завершён" },
  { id: 23, name: "Пенниуорт (Pennyworth)", genre: "Криминал", rating: 7.5, status: "Завершён" },
  { id: 24, name: "Бумажный дом (Money Heist)", genre: "Криминал", rating: 8.2, status: "Завершён" },
  { id: 25, name: "Эйфория (Euphoria)", genre: "Драма", rating: 8.4, status: "Идёт" },
  { id: 26, name: "Озарк (Ozark)", genre: "Криминал", rating: 8.5, status: "Завершён" },
  { id: 27, name: "Барри (Barry)", genre: "Комедия", rating: 8.3, status: "Завершён" },
  { id: 28, name: "Мир Дикого Запада (Westworld)", genre: "Фантастика", rating: 8.0, status: "Завершён" },
  { id: 29, name: "Однажды в сказке (Once Upon a Time)", genre: "Фэнтези", rating: 7.8, status: "Завершён" },
  { id: 30, name: "Карточный домик (House of Cards)", genre: "Драма", rating: 8.7, status: "Завершён" },
  { id: 31, name: "Благие знамения (Good Omens)", genre: "Фэнтези", rating: 8.0, status: "Идёт" },
  { id: 32, name: "Американская история ужасов (AHS)", genre: "Фэнтези", rating: 8.1, status: "Идёт" },
  { id: 33, name: "Мост (Bron/Broen)", genre: "Детектив", rating: 8.6, status: "Завершён" },
  { id: 34, name: "Утреннее шоу (The Morning Show)", genre: "Драма", rating: 8.2, status: "Идёт" },
  { id: 35, name: "Остаться в живых (Lost)", genre: "Фантастика", rating: 8.3, status: "Завершён" },
  { id: 36, name: "Люцифер (Lucifer)", genre: "Фэнтези", rating: 8.1, status: "Завершён" },
  { id: 37, name: "Хранители (Watchmen)", genre: "Фантастика", rating: 8.1, status: "Завершён" },
  { id: 38, name: "Благодать (Grace)", genre: "Детектив", rating: 7.6, status: "Идёт" },
  { id: 39, name: "Полиция Чикаго (Chicago P.D.)", genre: "Криминал", rating: 7.9, status: "Идёт" },
  { id: 40, name: "Касл (Castle)", genre: "Детектив", rating: 8.1, status: "Завершён" },
  { id: 41, name: "Академия Амбрелла (Umbrella Academy)", genre: "Фантастика", rating: 8.0, status: "Идёт" },
  { id: 42, name: "Видоизменённый углерод (Altered Carbon)", genre: "Фантастика", rating: 8.0, status: "Завершён" },
  { id: 43, name: "Клиент всегда мёртв (Six Feet Under)", genre: "Драма", rating: 8.7, status: "Завершён" },
  { id: 44, name: "Блэк Миррор (Black Mirror)", genre: "Фантастика", rating: 8.8, status: "Идёт" },
  { id: 45, name: "Пик Блайндерс (Peaky Blinders)", genre: "Криминал", rating: 8.8, status: "Завершён" },
  { id: 46, name: "Викинги (Vikings)", genre: "Фэнтези", rating: 8.5, status: "Завершён" },
  { id: 47, name: "Уэнсдей (Wednesday)", genre: "Комедия", rating: 8.2, status: "Идёт" },
  { id: 48, name: "Кобра Кай (Cobra Kai)", genre: "Комедия", rating: 8.5, status: "Идёт" },
  { id: 49, name: "Тед Лассо (Ted Lasso)", genre: "Комедия", rating: 8.8, status: "Идёт" },
  { id: 50, name: "Наследники (Succession)", genre: "Драма", rating: 8.9, status: "Завершён" },
];

function renderTable() {
  const tableBody = document.querySelector('tbody');
  tableBody.innerHTML = '';

  serials.forEach(serial => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${serial.id}</td>
      <td>${serial.name}</td>
      <td>${serial.genre}</td>
      <td>${serial.rating}</td>
      <td>${serial.status}</td>
    `;
    tableBody.appendChild(row);
  });
}

document.addEventListener('DOMContentLoaded', renderTable);