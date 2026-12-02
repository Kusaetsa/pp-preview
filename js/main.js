/* ===== Header and callback ===== */
(() => {
    const header = document.querySelector('.site-header');

    if (header) {
        const menu = header.querySelector('.header-menu-toggle');
        const nav = header.querySelector('.site-nav');

        if (menu && nav) {
            const setMenuOpen = (open) => {
                menu.setAttribute('aria-expanded', String(open));
                nav.classList.toggle('is-open', open);
            };

            menu.addEventListener('click', () => {
                setMenuOpen(menu.getAttribute('aria-expanded') !== 'true');
            });

            document.addEventListener('click', (event) => {
                if (!header.contains(event.target)) setMenuOpen(false);
            });

            header.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
                    setMenuOpen(false);
                    menu.focus();
                }
            });
        }

        // Callback dialog
        const callback = document.getElementById('callback-dialog');
        const callbackButton = header.querySelector('.callback-button');

        if (callback && callbackButton) {
            const form = callback.querySelector('.callback-form');

            if (form) {
                const phone = form.elements.phone;

                callbackButton.addEventListener('click', () => {
                    callback.showModal();
                });

                if (phone) {
                    phone.addEventListener('input', () => phone.setCustomValidity(''));
                }

                form.addEventListener('submit', (event) => {
                    event.preventDefault();

                    const number = phone.value.trim();

                    if (!/^\+?[0-9 ()-]+$/.test(number) ||
                        !/^\d{10,15}$/.test(number.replace(/\D/g, ''))) {
                        phone.setCustomValidity('Укажите телефон из 10–15 цифр.');
                        phone.reportValidity();
                        return;
                    }

                    const name = form.elements.name.value.trim();
                    const body = [
                        'Добрый день! Прошу перезвонить мне.',
                        'Телефон: ' + number
                    ];

                    if (name) body.push('Имя: ' + name);

                    const subject = encodeURIComponent('Заказ обратного звонка');
                    const message = encodeURIComponent(body.join('\r\n'));
                    const email = header.querySelector('.contact-email')?.getAttribute('href');

                    if (email) {
                        window.location.href = email + '?subject=' + subject + '&body=' + message;
                    }
                });
            }
        }
    }
})();

/* ===== Original script block 2 ===== */
const actionDialog = document.getElementById("action-dialog");
  const demoCopy = {
    quote: "Здесь откроется форма запроса расчёта. Это демонстрационный экран."
  };
  document.querySelectorAll("[data-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("action-title").textContent = button.textContent.trim();
      document.getElementById("action-copy").textContent = demoCopy[button.dataset.dialog];
      actionDialog.showModal();
    });
  });

/* ===== Original script block 3 ===== */
document.querySelector('#cases').addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-home-case]');
    if (trigger) document.getElementById(trigger.dataset.homeCase).showModal();
  });

/* ===== Original script block 5 ===== */
(() => {
  const section = document.getElementById('reviews');
  const viewport = section.querySelector('.pp-reviews__viewport');
  const track = document.getElementById('review-track');
  const prev = document.getElementById('review-prev');
  const next = document.getElementById('review-next');
  const status = section.querySelector('.pp-reviews__status');
  const originals = Array.from(track.children);
  const count = originals.length;
  const visible = 3;
  if (count <= visible) { prev.hidden = next.hidden = true; return; }
  const before = originals.slice(-visible).map(card => card.cloneNode(true));
  const after = originals.slice(0,visible).map(card => card.cloneNode(true));
  before.forEach(card => card.dataset.clone = 'true');
  after.forEach(card => card.dataset.clone = 'true');
  track.prepend(...before);
  track.append(...after);
  const cards = Array.from(track.children);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let position = visible, moving = false, fallback;
  function stride() { return originals[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap); }
  function access(announce) {
    cards.forEach((card,i) => {
      const shown = i >= position && i < position + visible;
      card.inert = !shown;
      card.setAttribute('aria-hidden', String(!shown));
    });
    if (announce) status.textContent = 'Показаны отзывы: ' + cards.slice(position,position + visible).map(card => card.dataset.company).join(', ');
  }
  function place(animate) {
    track.style.transition = animate ? 'transform 420ms cubic-bezier(.22,.61,.36,1)' : 'none';
    track.style.transform = 'translate3d(' + (-position * stride()) + 'px,0,0)';
  }
  function settle() {
    clearTimeout(fallback);
    if (position >= count + visible) position -= count;
    if (position < visible) position += count;
    place(false);
    access(false);
    moving = false;
  }
  function step(direction) {
    if (moving) return;
    moving = true;
    position += direction;
    place(!reduced.matches);
    access(true);
    if (reduced.matches) settle();
    else fallback = setTimeout(settle, 500);
  }
  track.addEventListener('transitionend', event => { if (event.target === track && event.propertyName === 'transform') settle(); });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  section.querySelector('.pp-reviews__carousel').addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  new ResizeObserver(() => { if (moving) settle(); else place(false); }).observe(viewport);
  place(false); access(false);
})();

/* ===== Original script block 6 ===== */
(() => {
  const section=document.getElementById('faq');
  const buttons=section.querySelectorAll('.faq-toggle:not(:disabled)');
  const setOpen=(button,open)=>{
    button.setAttribute('aria-expanded',String(open));
    button.closest('.faq-item').classList.toggle('is-open',open);
    const panel=document.getElementById(button.getAttribute('aria-controls'));
    panel.setAttribute('aria-hidden',String(!open));
    panel.inert=!open;
  };
  buttons.forEach(button=>setOpen(button,button.getAttribute('aria-expanded')==='true'));
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const open=button.getAttribute('aria-expanded')!=='true';
    buttons.forEach(other=>setOpen(other,other===button&&open));
  }));
})();

/* ===== Original script block 7 ===== */
(() => {
  const form = document.getElementById('project-form');
  if (!form) return;

  const phone = form.elements.phone;
  const email = form.elements.email;
  const input = document.getElementById('project-files');
  const list = document.getElementById('project-file-list');
  const status = document.getElementById('project-form-status');

  let selected = [];

  function renderFiles() {
    list.replaceChildren();
    list.hidden = selected.length === 0;

    selected.forEach((file, index) => {
      const row = document.createElement('li');

      const name = document.createElement('span');
      name.textContent = file.name;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Убрать файл ' + file.name);

      remove.addEventListener('click', () => {
        selected.splice(index, 1);

        if (!selected.length) {
          input.value = '';
        }

        renderFiles();
      });

      row.append(name, remove);
      list.append(row);
    });
  }

  input.addEventListener('change', () => {
    selected = Array.from(input.files);
    renderFiles();
  });

  phone.addEventListener('input', () => phone.setCustomValidity(''));
  email.addEventListener('input', () => email.setCustomValidity(''));

  form.addEventListener('submit', event => {
    event.preventDefault();

    phone.setCustomValidity('');
    email.setCustomValidity('');

    const phoneValue = phone.value.trim();
    const emailValue = email.value.trim();

    // Проверяем наличие хотя бы одного контакта
    if (!phoneValue && !emailValue) {
      phone.setCustomValidity('Укажите телефон или email');
      phone.reportValidity();
      return;
    }

    // Проверяем российский номер телефона
    if (phoneValue) {
      const phoneDigits = phoneValue.replace(/\D/g, '');

      const validPhone =
        phoneDigits.length === 10 ||
        (phoneDigits.length === 11 && /^[78]/.test(phoneDigits));

      if (!validPhone) {
        phone.setCustomValidity('Введите корректный номер телефона');
        phone.reportValidity();
        return;
      }
    }

    // Проверяем остальные обязательные поля и формат email
    if (!form.reportValidity()) return;

    // Standalone design preview: there is no connected submission endpoint.
    // Never show a success state or transmit personal information from this file.
    status.hidden = false;
    status.replaceChildren(
      document.createTextNode(
        'Заявка не отправлена: отправка формы в этом макете не подключена. Напишите нам на '
      )
    );

    const mail = document.createElement('a');
    mail.href = 'mailto:sale@petropakspb.ru';
    mail.textContent = 'sale@petropakspb.ru';

    status.append(mail, document.createTextNode(' или в мессенджер.'));
  });
})();

/* ===== Original script block 8 ===== */
(() => {
  const trigger = document.getElementById('city-trigger');
  const cityLabel = document.getElementById('current-city');
  const dialog = document.getElementById('city-dialog');
  const search = document.getElementById('city-search');
  const list = document.getElementById('city-list');
  const empty = document.getElementById('city-empty');
  const cities = ["Абакан", "Альметьевск", "Ангарск", "Арзамас", "Армавир", "Артем", "Архангельск", "Астрахань", "Ачинск", "Балаково", "Балашиха", "Барнаул", "Батайск", "Белгород", "Бердск", "Березники", "Бийск", "Благовещенск", "Братск", "Брянск", "Великий Новгород", "Владивосток", "Владикавказ", "Владимир", "Волгоград", "Волгодонск", "Волжский", "Вологда", "Воронеж", "Геленджик", "Грозный", "Дербент", "Дзержинск", "Димитровград", "Долгопрудный", "Домодедово", "Евпатория", "Екатеринбург", "Елец", "Ессентуки", "Железногорск", "Жуковский", "Златоуст", "Иваново", "Ижевск", "Иркутск", "Йошкар-Ола", "Казань", "Калининград", "Калуга", "Каменск-Уральский", "Камышин", "Каспийск", "Кемерово", "Керчь", "Киров", "Кисловодск", "Ковров", "Коломна", "Комсомольск-на-Амуре", "Копейск", "Королев", "Кострома", "Красногорск", "Краснодар", "Красноярск", "Курган", "Курск", "Кызыл", "Липецк", "Люберцы", "Магнитогорск", "Майкоп", "Махачкала", "Миасс", "Москва", "Мурманск", "Муром", "Мытищи", "Набережные Челны", "Назрань", "Нальчик", "Находка", "Невинномысск", "Нефтекамск", "Нефтеюганск", "Нижневартовск", "Нижнекамск", "Нижний Новгород", "Нижний Тагил", "Новокузнецк", "Новокуйбышевск", "Новомосковск", "Новороссийск", "Новосибирск", "Новочебоксарск", "Новочеркасск", "Новошахтинск", "Новый Уренгой", "Ногинск", "Норильск", "Ноябрьск", "Обнинск", "Одинцово", "Октябрьский", "Омск", "Орёл", "Оренбург", "Орехово-Зуево", "Орск", "Пенза", "Первоуральск", "Пермь", "Петрозаводск", "Петропавловск-Камчатский", "Подольск", "Прокопьевск", "Псков", "Пушкино", "Пятигорск", "Раменское", "Реутов", "Ростов-на-Дону", "Рубцовск", "Рыбинск", "Рязань", "Салават", "Самара", "Санкт-Петербург", "Саранск", "Саратов", "Северодвинск", "Северск", "Сергиев Посад", "Серпухов", "Симферополь", "Смоленск", "Сочи", "Ставрополь", "Старый Оскол", "Стерлитамак", "Сургут", "Сызрань", "Сыктывкар", "Таганрог", "Тамбов", "Тверь", "Тольятти", "Тула", "Тюмень", "Улан-Удэ", "Ульяновск", "Уссурийск", "Уфа", "Хабаровск", "Хасавюрт", "Химки", "Чебоксары", "Челябинск", "Череповец", "Черкесск", "Чита", "Шатура", "Шахты", "Щелково", "Щербинка", "Электросталь", "Элиста", "Энгельс", "Югорск", "Южно-Сахалинск", "Якутск", "Ярославль"];
  const storageKey = 'petropak.selectedCity';

  try {
    const saved = localStorage.getItem(storageKey);
    if (cities.includes(saved)) cityLabel.textContent = saved;
  } catch {
    // A preview opened from a file can still accept a city for the current session.
  }

  const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();

  function renderCities() {
    const query = normalize(search.value);
    const matches = cities.filter(city => normalize(city).includes(query));
    const items = matches.map(city => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = city;
      if (city === cityLabel.textContent) button.setAttribute('aria-current', 'true');
      row.append(button);
      return row;
    });
    list.replaceChildren(...items);
    empty.hidden = matches.length !== 0;
  }

  trigger.addEventListener('click', () => {
    search.value = '';
    renderCities();
    dialog.showModal();
  });
  search.addEventListener('input', renderCities);

  list.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    cityLabel.textContent = button.textContent;
    try {
      localStorage.setItem(storageKey, button.textContent);
    } catch {
      // The visible choice still works if storage is disabled.
    }
    dialog.close();
  });
})();
