const cardsContainer = document.createElement('div');
cardsContainer.classList.add('cards-container');
document.body.appendChild(cardsContainer);
export function renderCards(vegetables) {
  cardsContainer.innerHTML = vegetables
    .map((e) => {
      return `<div data-id="${e.id}" class="card">
          <h4 class="card__header">${e.title}</h4>
          <img
            class="card__img"
            src='${e.img}'
          />
         
          <div class="card-footer">
            <button data-id="${e.id}" class="card-footer__show-btn">Show price</button>
            <button data-id="${e.id}" class="card-footer__remove-btn">Remove</button>
          </div>
        </div>`;
    })
    .join('');
}
