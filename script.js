const openPopupBtn = document.getElementById('openPopup');
        const closePopupBtn = document.getElementById('closePopup');
        const popupWrapper = document.getElementById('popupWrapper');

        openPopupBtn.addEventListener('click', () => {
            popupWrapper.style.display = 'flex';
        });

        closePopupBtn.addEventListener('click', () => {
            popupWrapper.style.display = 'none';
        });

        popupWrapper.addEventListener('click', (event) => {
            if (event.target === popupWrapper) {
                popupWrapper.style.display = 'none';
            }
        }); 

        