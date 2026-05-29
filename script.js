// Interacciones: menú móvil, búsqueda, carrito y toast
document.addEventListener('DOMContentLoaded', () => {
	const hamburger = document.getElementById('hamburger');
	const mainNav = document.getElementById('mainNav');
	const searchToggle = document.querySelector('.search-toggle');
	const searchBar = document.getElementById('searchBar');
	const themeToggle = document.getElementById('themeToggle');
	const addBtns = document.querySelectorAll('.add-to-cart');
	const cartCountEl = document.getElementById('cartCount');
	const toast = document.getElementById('toast');

	let cartCount = 0;

	// Toggle mobile nav
	hamburger && hamburger.addEventListener('click', () => {
		mainNav.classList.toggle('visible');
		mainNav.style.display = mainNav.classList.contains('visible') ? 'flex' : '';
	});

	// Toggle search bar
	searchToggle && searchToggle.addEventListener('click', () => {
		if (searchBar) searchBar.style.display = searchBar.style.display === 'block' ? 'none' : 'block';
		const input = document.getElementById('searchInput'); if (input) input.focus();
	});

	// Add to cart
	addBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			cartCount += 1;
			if (cartCountEl) cartCountEl.textContent = cartCount;
			showToast('Añadido al carrito');
		});
	});

	// Theme: init and toggle (persisted)
	function applyTheme(theme){
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem('theme', theme);
		if(themeToggle) themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
	}

	const savedTheme = localStorage.getItem('theme');
	if(savedTheme){ applyTheme(savedTheme); }
	else {
		const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
		applyTheme(prefersDark ? 'dark' : 'light');
	}

	themeToggle && themeToggle.addEventListener('click', () => {
		const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
		applyTheme(current);
		showToast(current === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
	});

	function showToast(message, timeout = 1800){
		if (!toast) return;
		toast.textContent = message;
		toast.style.display = 'block';
		toast.style.opacity = '1';
		setTimeout(()=>{ toast.style.opacity = '0'; setTimeout(()=> toast.style.display='none', 300); }, timeout);
	}
});