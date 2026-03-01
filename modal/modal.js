function _createModalFooter(buttons) {
  if (buttons.length === 0) {
    return '';
  }

  document.querySelector('.modal-content__footer') &&
    document.querySelector('.modal-content__footer').remove();

  const modalFooter = document.createElement('div');
  modalFooter.classList.add('modal-content__footer');

  buttons.forEach((btn) => {
    const $btn = document.createElement('button');
    $btn.classList.add(`modal-content__${btn.text || 'default'}-btn`);
    $btn.textContent = btn.text || 'button';
    $btn.addEventListener('click', btn.handler || (() => console.log(null)));

    modalFooter.appendChild($btn);
  });

  return modalFooter;
}

function _createModal(options) {
  const modal = document.createElement('div');
  modal.classList.add('modal');
  modal.insertAdjacentHTML(
    'afterbegin',
    `<div class="modal__overlay"></div>
        <div class="modal-content" style="width: ${options.width || '250px'}">
          <div class="modal-content__header">
            <h2 class="modal-content__title">${options.title || 'Modal title'}</h2>
            <button style="display: none" class='modal-content__close-btn'>&times;</button>
          </div>
          <div class="modal-content-main">
              ${options.content || ''}
          </div>
        </div>
      `,
  );
  document.body.prepend(modal);
  return modal;
}

$.modal = function (options) {
  const ANIMATION_SPEED = 500;
  const $modal = _createModal(options);
  let closing = false;
  let destroyed = false;

  return {
    open() {
      if (destroyed) {
        return console.log('modal is destroyed');
      }

      !closing && $modal.classList.add('open');
      $modal.addEventListener('click', (e) => {
        if (
          e.target.closest('.modal__overlay') ||
          e.target.closest('.modal-content__close-btn')
        ) {
          this.close();
        }
      });
    },
    close() {
      closing = true;
      $modal.classList.remove('open');
      $modal.classList.add('hide');
      setTimeout(() => {
        $modal.classList.remove('hide');
        closing = false;
      }, ANIMATION_SPEED);
    },
    setTitle(html) {
      const title = document.querySelector('.modal-content__title');
      title.innerHTML = html;
    },
    setClosable(bool) {
      const closeBtn = document.querySelector('.modal-content__close-btn');
      bool ? (closeBtn.style.display = '') : (closeBtn.style.display = 'none');
    },
    setContent(html) {
      const content = document.querySelector('.modal-content-main');
      content.innerHTML = html;
    },
    setWidth(modalWidth) {
      options.width = modalWidth;
    },
    setFooterButtons(btnsArray) {
      const footer = document.querySelector('.modal-content__footer');
      btnsArray.length === 0
        ? footer && footer.remove()
        : document
            .querySelector('.modal-content')
            .append(_createModalFooter(btnsArray));
    },
    destroy() {
      $modal.removeEventListener('click', (e) => {
        if (
          e.target.closest('.modal__overlay') ||
          e.target.closest('.modal-content__close-btn')
        ) {
          this.close();
        }
      });
      document.querySelector('.modal').remove();
      destroyed = true;
    },
  };
};
