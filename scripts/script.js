'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const squareBody = document.querySelector('.square-body');
    const resetBtn = document.querySelector('.btn-reset');
    
    // Сохраняем начальный порядок для сброса
    const initialBlocks = Array.from(document.querySelectorAll('.block'));

    // Функция анимации и обмена
    function animateSwap(el1, el2) {
        // 1. Получаем текущие позиции (координаты)
        const rect1 = el1.getBoundingClientRect();
        const rect2 = el2.getBoundingClientRect();

        // 2. Вычисляем разницу в расстоянии
        const deltaX = rect1.left - rect2.left;
        const deltaY = rect1.top - rect2.top;

        // 3. Меняем местами в DOM
        const temp = document.createElement('div');
        el1.before(temp);
        el2.before(el1);
        temp.replaceWith(el2);

        // 4. Запуск анимации
        // Анимируем первый блок (из старой позиции в новую)
        el1.animate([
            { transform: `translate(${deltaX}px, ${deltaY}px)` },
            { transform: 'translate(0, 0)' }
        ], {
            duration: 300,
            easing: 'ease-in-out'
        });

        // Анимируем второй блок (в обратную сторону)
        el2.animate([
            { transform: `translate(${-deltaX}px, ${-deltaY}px)` },
            { transform: 'translate(0, 0)' }
        ], {
            duration: 300,
            easing: 'ease-in-out'
        });
    }

    // Обработка кликов (Задача 1-4)
    squareBody.addEventListener('click', (event) => {
        const arrow = event.target.closest('.arrow');
        if (!arrow) return;

        const currentBlock = arrow.closest('.block');
        const blocks = Array.from(document.querySelectorAll('.block'));
        const currentIndex = blocks.indexOf(currentBlock);
        
        let targetIndex = -1;

        // Логика перемещения 5x5
        if (arrow.classList.contains('top')) {
            targetIndex = currentIndex - 5;
        } else if (arrow.classList.contains('bottom')) {
            targetIndex = currentIndex + 5;
        } else if (arrow.classList.contains('left')) {
            if (currentIndex % 5 !== 0) targetIndex = currentIndex - 1;
        } else if (arrow.classList.contains('right')) {
            if ((currentIndex + 1) % 5 !== 0) targetIndex = currentIndex + 1;
        }

        if (targetIndex >= 0 && targetIndex < blocks.length) {
            animateSwap(currentBlock, blocks[targetIndex]);
        }
    });

    // Сброс без перезагрузки
    resetBtn.addEventListener('click', () => {
        squareBody.innerHTML = '';
        initialBlocks.forEach(block => {
            squareBody.appendChild(block);
        });
        console.log("Состояние: сброшено - клетки на своих местах");
    });
});