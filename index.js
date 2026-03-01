import { vegetables } from './products.js';
import { renderCards } from './renderCards.js';

let restVegetables = [...vegetables];

document.addEventListener('DOMContentLoaded', () => {
  renderCards(vegetables);
  const cardsContainer = document.querySelector('.cards-container');

  function showPrice(vegetable) {
    modal.setTitle(vegetable.title);
    modal.setClosable(true);
    modal.setWidth('250px');
    modal.setContent(
      `<p class="modal-content-main__description">${vegetable.description}</p> <hr class="modal-content-main__separator"> <strong class="modal-content-main__price">Price: ${vegetable.price}</strong>`,
    );
    modal.setFooterButtons([]);
    setTimeout(() => modal.open(), 0);
  }

  function removeCard(vegetable) {
    modal.setTitle(vegetable.title);
    modal.setClosable(false);
    modal.setWidth('250px');
    modal.setContent(
      `<p class="modal-content-main__description"> Do you really wanted to remove <b>${vegetable.title}</b> card?</p>`,
    );
    modal.setFooterButtons([
      {
        text: 'yes',
        handler() {
          restVegetables = restVegetables.filter((v) => v.id != vegetable.id);
          renderCards(restVegetables);
          modal.close();
        },
      },
      {
        text: 'no',
        handler() {
          modal.close();
        },
      },
    ]);

    setTimeout(() => modal.open(), 0);
  }
  cardsContainer.addEventListener('click', (e) => {
    if (e.target.closest('.card-footer__show-btn')) {
      const vegetable = vegetables.find((v) => e.target.dataset.id == v.id);
      showPrice(vegetable);
    }
    if (e.target.closest('.card-footer__remove-btn')) {
      const vegetable = vegetables.find((v) => e.target.dataset.id == v.id);
      removeCard(vegetable);
    }
  });
});
