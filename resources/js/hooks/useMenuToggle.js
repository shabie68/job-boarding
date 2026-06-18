import { useState, useEffect } from 'react';

export const useMenuToggle = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const showMenu = () => {
        setIsMenuOpen(true);
        
        setTimeout(() => {
            document.querySelector('.menubar-links')?.classList.add('gorgeous-animate-menu');
            document.querySelectorAll('.bj-menubar-selector').forEach((element) => {
                element.classList.remove('bj-d-responsive');
                element.classList.add('bj-d-sm-responsive');
                element.classList.add('bj-w-fit-content');
            });
        }, 10);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
        
        setTimeout(() => {
            document.querySelector('.menubar-links')?.classList.remove('gorgeous-animate-menu');
            document.querySelectorAll('.bj-menubar-selector').forEach((element) => {
                element.classList.add('bj-d-responsive');
                element.classList.remove('bj-d-sm-responsive');
                element.classList.remove('bj-w-fit-content');
            });
        }, 10);
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            document.querySelector('.menubar-links')?.classList.remove('gorgeous-animate-menu');
            document.querySelectorAll('.bj-menubar-selector').forEach((element) => {
                element.classList.add('bj-d-responsive');
                element.classList.remove('bj-d-sm-responsive');
                element.classList.remove('bj-w-fit-content');
            });
        };
    }, []);

    return { isMenuOpen, showMenu, closeMenu };
};