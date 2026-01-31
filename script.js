// Library Management System - Pure HTML, CSS & JavaScript Implementation

// Data
const books = [
    {
        id: 'BK001',
        name: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        category: 'Fiction',
        publisher: 'Scribner',
        available: true,
        description: 'A classic novel about the American Dream set in the Jazz Age.',
        publishedYear: 1925,
        copies: 5,
        availableCopies: 3,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop'
    },
    {
        id: 'BK002',
        name: 'A Brief History of Time',
        author: 'Stephen Hawking',
        category: 'Science',
        publisher: 'Bantam Books',
        available: true,
        description: 'A landmark exploration of the universe and our place in it.',
        publishedYear: 1988,
        copies: 3,
        availableCopies: 2,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop'
    },
    {
        id: 'BK003',
        name: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        category: 'Fiction',
        publisher: 'J.B. Lippincott & Co.',
        available: false,
        description: 'A powerful story of racial injustice and moral growth in the American South.',
        publishedYear: 1960,
        copies: 4,
        availableCopies: 0,
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop'
    },
    {
        id: 'BK004',
        name: 'Sapiens: A Brief History of Humankind',
        author: 'Yuval Noah Harari',
        category: 'History',
        publisher: 'Harper',
        available: true,
        description: 'An exploration of how Homo sapiens came to dominate the world.',
        publishedYear: 2011,
        copies: 6,
        availableCopies: 4,
        image: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=300&h=400&fit=crop'
    },
    {
        id: 'BK005',
        name: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'Technology',
        publisher: 'Prentice Hall',
        available: true,
        description: 'A handbook of agile software craftsmanship.',
        publishedYear: 2008,
        copies: 3,
        availableCopies: 1,
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=400&fit=crop'
    },
    {
        id: 'BK006',
        name: 'The Republic',
        author: 'Plato',
        category: 'Philosophy',
        publisher: 'Penguin Classics',
        available: true,
        description: 'A Socratic dialogue on justice, the just city-state, and the just man.',
        publishedYear: -380,
        copies: 2,
        availableCopies: 2,
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop'
    },
    {
        id: 'BK007',
        name: 'Steve Jobs',
        author: 'Walter Isaacson',
        category: 'Biography',
        publisher: 'Simon & Schuster',
        available: false,
        description: 'The exclusive biography based on extensive interviews with Steve Jobs.',
        publishedYear: 2011,
        copies: 4,
        availableCopies: 0,
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop'
    },
    {
        id: 'BK008',
        name: 'Pride and Prejudice',
        author: 'Jane Austen',
        category: 'Literature',
        publisher: 'T. Egerton',
        available: true,
        description: 'A romantic novel following the emotional development of Elizabeth Bennet.',
        publishedYear: 1813,
        copies: 5,
        availableCopies: 3,
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop'
    },
    {
        id: 'BK009',
        name: 'The Selfish Gene',
        author: 'Richard Dawkins',
        category: 'Science',
        publisher: 'Oxford University Press',
        available: true,
        description: 'A gene-centered view of evolution and natural selection.',
        publishedYear: 1976,
        copies: 2,
        availableCopies: 1,
        image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop'
    },
    {
        id: 'BK010',
        name: 'The Pragmatic Programmer',
        author: 'David Thomas & Andrew Hunt',
        category: 'Technology',
        publisher: 'Addison-Wesley',
        available: true,
        description: 'Essential practices for modern software development.',
        publishedYear: 1999,
        copies: 4,
        availableCopies: 2,
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=300&h=400&fit=crop'
    },
    {
        id: 'BK011',
        name: 'Meditations',
        author: 'Marcus Aurelius',
        category: 'Philosophy',
        publisher: 'Penguin Classics',
        available: true,
        description: 'Personal writings of the Roman Emperor on Stoic philosophy.',
        publishedYear: 180,
        copies: 3,
        availableCopies: 3,
        image: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=300&h=400&fit=crop'
    },
    {
        id: 'BK012',
        name: '1984',
        author: 'George Orwell',
        category: 'Fiction',
        publisher: 'Secker & Warburg',
        available: true,
        description: 'A dystopian social science fiction novel and cautionary tale.',
        publishedYear: 1949,
        copies: 6,
        availableCopies: 2,
        image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop'
    },
];

const categories = [
    'All',
    'Fiction',
    'Non-Fiction',
    'Science',
    'Technology',
    'History',
    'Biography',
    'Philosophy',
    'Literature',
];

let issuedBooks = [
    {
        id: 'ISS001',
        bookId: 'BK003',
        bookName: 'To Kill a Mockingbird',
        studentName: 'John Doe',
        registerNumber: 'REG2024001',
        issueDate: '2024-01-15',
        returnDate: '2024-01-29',
        isReturned: false,
    },
    {
        id: 'ISS002',
        bookId: 'BK007',
        bookName: 'Steve Jobs',
        studentName: 'Jane Smith',
        registerNumber: 'REG2024002',
        issueDate: '2024-01-20',
        returnDate: '2024-02-03',
        isReturned: false,
    },
];

const conditionOptions = [
    { value: 'excellent', label: 'Excellent', description: 'Like new condition' },
    { value: 'good', label: 'Good', description: 'Minor wear, fully functional' },
    { value: 'fair', label: 'Fair', description: 'Noticeable wear but readable' },
    { value: 'poor', label: 'Poor', description: 'Significant damage' },
];

// State
let currentPage = 'home';
let searchQuery = '';
let selectedCategory = 'All';
let selectedBook = null;
let selectedIssueId = '';
let selectedCondition = '';
let filtersVisible = false;

// Utility Functions
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function isOverdue(returnDate) {
    return new Date(returnDate) < new Date();
}

function getStats() {
    const totalBooks = books.reduce((acc, b) => acc + b.copies, 0);
    const availableBooks = books.reduce((acc, b) => acc + b.availableCopies, 0);
    const activeIssues = issuedBooks.filter(i => !i.isReturned);
    const overdueBooks = activeIssues.filter(i => isOverdue(i.returnDate)).length;

    return {
        totalBooks,
        availableBooks,
        issuedBooks: activeIssues.length,
        overdueBooks
    };
}

function getCategoryStats() {
    return books.reduce((acc, book) => {
        acc[book.category] = (acc[book.category] || 0) + book.copies;
        return acc;
    }, {});
}

// Navigation Functions
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    document.getElementById(`${pageName}-page`).classList.add('active');

    // Update navigation
    updateNavigation(pageName);

    // Update page-specific content
    switch (pageName) {
        case 'home':
            updateHomeStats();
            break;
        case 'catalog':
            initializeCatalog();
            break;
        case 'issue':
            initializeIssueForm();
            break;
        case 'return':
            initializeReturnForm();
            break;
        case 'dashboard':
            initializeDashboard();
            break;
    }

    currentPage = pageName;
}

function updateNavigation(activePage) {
    // Desktop navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === activePage) {
            link.classList.add('active');
        }
    });

    // Mobile navigation
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.classList.remove('bg-primary', 'text-primary-foreground');
        link.classList.add('text-muted-foreground', 'hover:bg-muted', 'hover:text-foreground');
        if (link.dataset.page === activePage) {
            link.classList.remove('text-muted-foreground', 'hover:bg-muted', 'hover:text-foreground');
            link.classList.add('bg-primary', 'text-primary-foreground');
        }
    });
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
    } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
}

// Home Page Functions
function updateHomeStats() {
    const stats = getStats();
    document.getElementById('total-books-stat').textContent = stats.totalBooks;
    document.getElementById('available-books-stat').textContent = stats.availableBooks;
    document.getElementById('issued-books-stat').textContent = stats.issuedBooks;
    document.getElementById('overdue-books-stat').textContent = stats.overdueBooks;
}

// Catalog Page Functions
function initializeCatalog() {
    renderCategoryFilters();
    renderBooks();
    setupCatalogEventListeners();
}

function renderCategoryFilters() {
    const filtersContainer = document.getElementById('category-filters');
    filtersContainer.innerHTML = '';

    categories.forEach(category => {
        const chip = document.createElement('button');
        chip.className = `category-chip ${selectedCategory === category ? 'selected' : ''}`;
        chip.textContent = category;
        chip.onclick = () => selectCategory(category);
        filtersContainer.appendChild(chip);
    });
}

function selectCategory(category) {
    selectedCategory = category;
    renderCategoryFilters();
    renderBooks();
}

function renderBooks() {
    const filteredBooks = getFilteredBooks();
    const booksGrid = document.getElementById('books-grid');
    const noResults = document.getElementById('no-results');

    // Update counts
    document.getElementById('filtered-count').textContent = filteredBooks.length;
    document.getElementById('available-count').textContent = filteredBooks.filter(b => b.available).length;
    
    const categoryText = document.getElementById('category-filter-text');
    if (selectedCategory !== 'All') {
        categoryText.innerHTML = ` in <span class="font-semibold text-primary">${selectedCategory}</span>`;
    } else {
        categoryText.innerHTML = '';
    }

    if (filteredBooks.length === 0) {
        booksGrid.classList.add('hidden');
        noResults.classList.remove('hidden');
        return;
    }

    booksGrid.classList.remove('hidden');
    noResults.classList.add('hidden');

    booksGrid.innerHTML = '';
    filteredBooks.forEach((book, index) => {
        const bookCard = createBookCard(book, index);
        booksGrid.appendChild(bookCard);
    });
}

function getFilteredBooks() {
    return books.filter(book => {
        const matchesSearch = 
            book.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.author.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
}

function createBookCard(book, index) {
    const card = document.createElement('article');
    card.className = 'book-card cursor-pointer group animate-fade-in';
    card.style.animationDelay = `${index * 0.05}s`;
    card.onclick = () => openBookModal(book);

    card.innerHTML = `
        <div class="mb-4 flex items-center justify-between">
            <span class="category-badge">${book.category}</span>
            <span class="availability-badge ${book.available ? 'available' : 'unavailable'}">
                <span class="h-2 w-2 rounded-full ${book.available ? 'bg-success' : 'bg-destructive'}"></span>
                ${book.available ? 'Available' : 'Unavailable'}
            </span>
        </div>

        <div class="mb-5 flex h-36 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-[1.02] overflow-hidden" style="background: linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--accent) / 0.15))">
            <img src="${book.image}" 
                 alt="${book.name} cover" 
                 class="w-full h-full object-cover" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
            <div class="w-full h-full flex items-center justify-center" style="display: none;">
                <i data-lucide="book-open" class="h-14 w-14 text-primary/50 transition-colors group-hover:text-primary/70"></i>
            </div>
        </div>

        <h3 class="mb-3 line-clamp-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary" style="font-family: var(--font-display)">
            ${book.name}
        </h3>

        <div class="space-y-2.5 text-sm text-muted-foreground">
            <div class="flex items-center gap-2.5">
                <i data-lucide="user" class="h-4 w-4 flex-shrink-0 text-secondary"></i>
                <span class="truncate">${book.author}</span>
            </div>
            <div class="flex items-center gap-2.5">
                <i data-lucide="building-2" class="h-4 w-4 flex-shrink-0 text-secondary"></i>
                <span class="truncate">${book.publisher}</span>
            </div>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <i data-lucide="hash" class="h-4 w-4 flex-shrink-0 text-secondary"></i>
                    <span>${book.id}</span>
                </div>
                <div class="flex items-center gap-2.5">
                    <i data-lucide="calendar" class="h-4 w-4 flex-shrink-0 text-secondary"></i>
                    <span>${book.publishedYear > 0 ? book.publishedYear : `${Math.abs(book.publishedYear)} BC`}</span>
                </div>
            </div>
        </div>

        <div class="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span class="text-xs font-medium text-muted-foreground">
                <span class="text-success font-bold">${book.availableCopies}</span> of ${book.copies} available
            </span>
            <span class="text-xs font-bold text-primary group-hover:underline">View Details →</span>
        </div>
    `;

    return card;
}

function setupCatalogEventListeners() {
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderBooks();
    });
}

function toggleFilters() {
    const filters = document.getElementById('category-filters');
    const toggleText = document.getElementById('filter-toggle-text');
    
    filtersVisible = !filtersVisible;
    
    if (filtersVisible) {
        filters.classList.remove('hidden');
        filters.classList.add('flex');
        toggleText.textContent = 'Hide Filters';
    } else {
        filters.classList.add('hidden');
        filters.classList.remove('flex');
        toggleText.textContent = 'Show Filters';
    }
}

function clearFilters() {
    searchQuery = '';
    selectedCategory = 'All';
    document.getElementById('search-input').value = '';
    renderCategoryFilters();
    renderBooks();
}

// Book Modal Functions
function openBookModal(book) {
    selectedBook = book;
    const modal = document.getElementById('book-modal');
    
    // Update modal content
    updateBookModalContent(book);
    
    // Show modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeBookModal() {
    const modal = document.getElementById('book-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    selectedBook = null;
}

function updateBookModalContent(book) {
    // Update badges
    const badgesContainer = document.getElementById('modal-badges');
    badgesContainer.innerHTML = `
        <span class="category-badge">${book.category}</span>
        <span class="availability-badge ${book.available ? 'available' : 'unavailable'}">
            <span class="h-2 w-2 rounded-full ${book.available ? 'bg-success' : 'bg-destructive'}"></span>
            ${book.available ? 'Available' : 'Unavailable'}
        </span>
    `;

    // Update title
    document.getElementById('modal-book-title').textContent = book.name;

    // Update details
    const detailsContainer = document.getElementById('modal-book-details');
    detailsContainer.innerHTML = `
        <div class="flex items-center gap-3">
            <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                <i data-lucide="user" class="h-4 w-4 text-muted-foreground"></i>
            </div>
            <div>
                <p class="text-xs text-muted-foreground">Author</p>
                <p class="font-semibold text-foreground">${book.author}</p>
            </div>
        </div>

        <div class="flex items-center gap-3">
            <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                <i data-lucide="building-2" class="h-4 w-4 text-muted-foreground"></i>
            </div>
            <div>
                <p class="text-xs text-muted-foreground">Publisher</p>
                <p class="font-semibold text-foreground">${book.publisher}</p>
            </div>
        </div>

        <div class="grid grid-cols-3 gap-3">
            <div class="flex items-center gap-2">
                <i data-lucide="hash" class="h-4 w-4 text-muted-foreground"></i>
                <div>
                    <p class="text-xs text-muted-foreground">ID</p>
                    <p class="font-semibold text-foreground">${book.id}</p>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <i data-lucide="calendar" class="h-4 w-4 text-muted-foreground"></i>
                <div>
                    <p class="text-xs text-muted-foreground">Year</p>
                    <p class="font-semibold text-foreground">
                        ${book.publishedYear > 0 ? book.publishedYear : `${Math.abs(book.publishedYear)} BC`}
                    </p>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <i data-lucide="layers" class="h-4 w-4 text-muted-foreground"></i>
                <div>
                    <p class="text-xs text-muted-foreground">Copies</p>
                    <p class="font-semibold text-foreground">${book.availableCopies}/${book.copies}</p>
                </div>
            </div>
        </div>
    `;

    // Update description
    document.getElementById('modal-book-description').textContent = book.description;

    // Update actions
    const actionsContainer = document.getElementById('modal-actions');
    if (book.available) {
        actionsContainer.innerHTML = `
            <button onclick="showPage('issue'); closeBookModal()" class="btn-accent flex-1 justify-center">
                Issue This Book
            </button>
            <button onclick="closeBookModal()" class="btn-secondary flex-1 justify-center">
                Close
            </button>
        `;
    } else {
        actionsContainer.innerHTML = `
            <button class="btn-secondary flex-1 opacity-50 cursor-not-allowed" disabled>
                Currently Unavailable
            </button>
            <button onclick="closeBookModal()" class="btn-secondary flex-1 justify-center">
                Close
            </button>
        `;
    }
}

// Issue Page Functions
function initializeIssueForm() {
    populateBookSelect();
    setDefaultDates();
    setupIssueFormEventListeners();
    resetIssueFormState();
}

function populateBookSelect() {
    const bookSelect = document.getElementById('book-select');
    const availableBooks = books.filter(book => book.available);
    
    bookSelect.innerHTML = '<option value="">Choose a book...</option>';
    
    availableBooks.forEach(book => {
        const option = document.createElement('option');
        option.value = book.id;
        option.textContent = `${book.name} by ${book.author} (${book.availableCopies} available)`;
        bookSelect.appendChild(option);
    });

    // Show/hide warning
    const warning = document.getElementById('no-books-warning');
    const submitBtn = document.getElementById('issue-submit-btn');
    
    if (availableBooks.length === 0) {
        warning.classList.remove('hidden');
        submitBtn.disabled = true;
    } else {
        warning.classList.add('hidden');
        submitBtn.disabled = false;
    }
}

function setDefaultDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('issue-date').value = today;
}

function setupIssueFormEventListeners() {
    const form = document.getElementById('issue-form');
    form.addEventListener('submit', handleIssueSubmit);

    // Clear errors on input
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', () => clearFieldError(input.name || input.id));
    });

    // Update return date min value when issue date changes
    const issueDate = document.getElementById('issue-date');
    const returnDate = document.getElementById('return-date');
    issueDate.addEventListener('change', () => {
        returnDate.min = issueDate.value;
    });
}

function handleIssueSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        studentName: formData.get('studentName'),
        registerNumber: formData.get('registerNumber'),
        bookId: formData.get('bookId'),
        issueDate: formData.get('issueDate'),
        returnDate: formData.get('returnDate')
    };

    if (validateIssueForm(data)) {
        const book = books.find(b => b.id === data.bookId);
        if (book && issueBook(data, book)) {
            showIssueSuccess(book, data);
        }
    }
}

function validateIssueForm(data) {
    let isValid = true;

    // Student name validation
    if (!data.studentName.trim()) {
        showFieldError('student-name', 'Student name is required');
        isValid = false;
    } else if (data.studentName.trim().length < 3) {
        showFieldError('student-name', 'Name must be at least 3 characters');
        isValid = false;
    }

    // Register number validation
    if (!data.registerNumber.trim()) {
        showFieldError('register-number', 'Register number is required');
        isValid = false;
    } else if (!/^[A-Za-z0-9]+$/.test(data.registerNumber)) {
        showFieldError('register-number', 'Invalid register number format');
        isValid = false;
    }

    // Book selection validation
    if (!data.bookId) {
        showFieldError('book-select', 'Please select a book');
        isValid = false;
    }

    // Issue date validation
    if (!data.issueDate) {
        showFieldError('issue-date', 'Issue date is required');
        isValid = false;
    }

    // Return date validation
    if (!data.returnDate) {
        showFieldError('return-date', 'Return date is required');
        isValid = false;
    } else if (data.issueDate && new Date(data.returnDate) <= new Date(data.issueDate)) {
        showFieldError('return-date', 'Return date must be after issue date');
        isValid = false;
    }

    return isValid;
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}-error`);
    
    field.classList.add('error');
    errorElement.classList.remove('hidden');
    errorElement.querySelector('span').textContent = message;
}

function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}-error`);
    
    field.classList.remove('error');
    errorElement.classList.add('hidden');
}

function issueBook(data, book) {
    if (book.availableCopies <= 0) return false;

    // Update book availability
    book.availableCopies--;
    book.available = book.availableCopies > 0;

    // Add to issued books
    const newIssue = {
        id: `ISS${Date.now()}`,
        bookId: data.bookId,
        bookName: book.name,
        studentName: data.studentName,
        registerNumber: data.registerNumber,
        issueDate: data.issueDate,
        returnDate: data.returnDate,
        isReturned: false
    };

    issuedBooks.unshift(newIssue);
    return true;
}

function showIssueSuccess(book, data) {
    document.getElementById('issue-form').classList.add('hidden');
    document.getElementById('issue-success').classList.remove('hidden');
    
    document.getElementById('issued-book-name').textContent = book.name;
    document.getElementById('issued-student-name').textContent = data.studentName;
    document.getElementById('return-by-date').textContent = formatDate(data.returnDate);
}

function resetIssueForm() {
    document.getElementById('issue-form').classList.remove('hidden');
    document.getElementById('issue-success').classList.add('hidden');
    
    // Reset form
    document.getElementById('issue-form').reset();
    setDefaultDates();
    
    // Clear errors
    document.querySelectorAll('.form-input').forEach(input => {
        input.classList.remove('error');
    });
    document.querySelectorAll('[id$="-error"]').forEach(error => {
        error.classList.add('hidden');
    });
    
    // Repopulate book select
    populateBookSelect();
}

function resetIssueFormState() {
    resetIssueForm();
}

// Return Page Functions
function initializeReturnForm() {
    renderIssuedBooks();
    setupReturnFormEventListeners();
    resetReturnFormState();
}

function renderIssuedBooks() {
    const activeIssues = issuedBooks.filter(issue => !issue.isReturned);
    const container = document.getElementById('issued-books-list');
    const noBooks = document.getElementById('no-issued-books');

    if (activeIssues.length === 0) {
        container.classList.add('hidden');
        noBooks.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    noBooks.classList.add('hidden');

    container.innerHTML = '';
    activeIssues.forEach(issue => {
        const issueElement = createIssuedBookElement(issue);
        container.appendChild(issueElement);
    });
}

function createIssuedBookElement(issue) {
    const isSelected = selectedIssueId === issue.id;
    const overdue = isOverdue(issue.returnDate);

    const element = document.createElement('button');
    element.type = 'button';
    element.className = `w-full text-left p-4 rounded-xl border-2 transition-all ${
        isSelected
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50 hover:bg-muted/50'
    }`;
    element.onclick = () => selectIssueForReturn(issue.id);

    element.innerHTML = `
        <div class="flex items-start justify-between gap-4">
            <div>
                <p class="font-semibold text-foreground">${issue.bookName}</p>
                <p class="text-sm text-muted-foreground">${issue.studentName} • ${issue.registerNumber}</p>
                <p class="text-xs text-muted-foreground mt-1">
                    Issued: ${new Date(issue.issueDate).toLocaleDateString()}
                </p>
            </div>
            <div class="text-right">
                <span class="text-xs font-bold px-2 py-1 rounded-full ${
                    overdue
                        ? 'bg-destructive/10 text-destructive'
                        : 'bg-success/10 text-success'
                }">
                    ${overdue ? 'OVERDUE' : 'ON TIME'}
                </span>
                <p class="text-xs text-muted-foreground mt-2">
                    Due: ${new Date(issue.returnDate).toLocaleDateString()}
                </p>
            </div>
        </div>
    `;

    return element;
}

function selectIssueForReturn(issueId) {
    selectedIssueId = issueId;
    renderIssuedBooks();
    showReturnForm();
}

function showReturnForm() {
    const selectedIssue = issuedBooks.find(i => i.id === selectedIssueId);
    if (!selectedIssue) return;

    const form = document.getElementById('return-form');
    form.classList.remove('hidden');

    // Update selected book info
    updateSelectedBookInfo(selectedIssue);
    
    // Render condition options
    renderConditionOptions();
    
    // Set default return date
    document.getElementById('actual-return-date').value = new Date().toISOString().split('T')[0];
}

function updateSelectedBookInfo(issue) {
    const container = document.getElementById('selected-book-info');
    const overdue = isOverdue(issue.returnDate);

    container.innerHTML = `
        <div class="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
                <p class="text-muted-foreground">Book</p>
                <p class="font-semibold text-foreground">${issue.bookName}</p>
            </div>
            <div>
                <p class="text-muted-foreground">Student</p>
                <p class="font-semibold text-foreground">${issue.studentName}</p>
            </div>
            <div>
                <p class="text-muted-foreground">Issue Date</p>
                <p class="font-semibold text-foreground">${new Date(issue.issueDate).toLocaleDateString()}</p>
            </div>
            <div>
                <p class="text-muted-foreground">Due Date</p>
                <p class="font-semibold ${overdue ? 'text-destructive' : 'text-foreground'}">
                    ${new Date(issue.returnDate).toLocaleDateString()}
                    ${overdue ? ' (Overdue)' : ''}
                </p>
            </div>
        </div>
    `;
}

function renderConditionOptions() {
    const container = document.getElementById('condition-options');
    container.innerHTML = '';

    conditionOptions.forEach(option => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `p-4 rounded-xl border-2 text-left transition-all ${
            selectedCondition === option.value
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
        }`;
        button.onclick = () => selectCondition(option.value);

        button.innerHTML = `
            <p class="font-semibold text-foreground">${option.label}</p>
            <p class="text-xs text-muted-foreground">${option.description}</p>
        `;

        container.appendChild(button);
    });
}

function selectCondition(condition) {
    selectedCondition = condition;
    renderConditionOptions();
    clearFieldError('condition');
}

function setupReturnFormEventListeners() {
    const searchInput = document.getElementById('return-search-input');
    searchInput.addEventListener('input', (e) => {
        filterIssuedBooks(e.target.value);
    });

    const form = document.getElementById('return-form');
    form.addEventListener('submit', handleReturnSubmit);
}

function filterIssuedBooks(query) {
    const activeIssues = issuedBooks.filter(issue => !issue.isReturned);
    const filteredIssues = activeIssues.filter(issue =>
        issue.registerNumber.toLowerCase().includes(query.toLowerCase()) ||
        issue.bookId.toLowerCase().includes(query.toLowerCase()) ||
        issue.studentName.toLowerCase().includes(query.toLowerCase())
    );

    const container = document.getElementById('issued-books-list');
    container.innerHTML = '';

    if (filteredIssues.length === 0) {
        container.innerHTML = '<p class="text-center py-8 text-muted-foreground">No matching records found</p>';
        return;
    }

    filteredIssues.forEach(issue => {
        const issueElement = createIssuedBookElement(issue);
        container.appendChild(issueElement);
    });
}

function handleReturnSubmit(e) {
    e.preventDefault();
    
    const returnDate = document.getElementById('actual-return-date').value;
    
    if (validateReturnForm(returnDate)) {
        if (processReturn(selectedIssueId, selectedCondition, returnDate)) {
            showReturnSuccess();
        }
    }
}

function validateReturnForm(returnDate) {
    let isValid = true;

    if (!selectedCondition) {
        showFieldError('condition', 'Please select book condition');
        isValid = false;
    }

    if (!returnDate) {
        showFieldError('actual-return-date', 'Return date is required');
        isValid = false;
    }

    return isValid;
}

function processReturn(issueId, condition, returnDate) {
    const issue = issuedBooks.find(i => i.id === issueId);
    if (!issue || issue.isReturned) return false;

    // Update issued book
    issue.isReturned = true;
    issue.condition = condition;
    issue.returnedOn = returnDate;

    // Update book availability
    const book = books.find(b => b.id === issue.bookId);
    if (book) {
        book.availableCopies++;
        book.available = true;
    }

    return true;
}

function showReturnSuccess() {
    const selectedIssue = issuedBooks.find(i => i.id === selectedIssueId);
    const conditionLabel = conditionOptions.find(c => c.value === selectedCondition)?.label || selectedCondition;

    document.getElementById('return-search-section').classList.add('hidden');
    document.getElementById('return-form').classList.add('hidden');
    document.getElementById('return-success').classList.remove('hidden');
    
    document.getElementById('returned-book-name').textContent = selectedIssue.bookName;
    document.getElementById('returned-student-name').textContent = selectedIssue.studentName;
    document.getElementById('returned-condition').textContent = conditionLabel;
}

function resetReturnForm() {
    document.getElementById('return-search-section').classList.remove('hidden');
    document.getElementById('return-form').classList.add('hidden');
    document.getElementById('return-success').classList.add('hidden');
    
    selectedIssueId = '';
    selectedCondition = '';
    
    document.getElementById('return-search-input').value = '';
    renderIssuedBooks();
    
    // Clear errors
    document.querySelectorAll('[id$="-error"]').forEach(error => {
        error.classList.add('hidden');
    });
}

function resetReturnFormState() {
    resetReturnForm();
}

// Dashboard Page Functions
function initializeDashboard() {
    updateDashboardStats();
    renderActiveIssues();
    renderReturnedBooks();
    renderCategoryStats();
}

function updateDashboardStats() {
    const stats = getStats();
    document.getElementById('dashboard-total-books').textContent = stats.totalBooks;
    document.getElementById('dashboard-available-books').textContent = stats.availableBooks;
    document.getElementById('dashboard-issued-books').textContent = stats.issuedBooks;
    document.getElementById('dashboard-overdue-books').textContent = stats.overdueBooks;
}

function renderActiveIssues() {
    const activeIssues = issuedBooks.filter(i => !i.isReturned);
    const container = document.getElementById('active-issues-list');
    const noIssues = document.getElementById('no-active-issues');
    const count = document.getElementById('active-issues-count');

    count.textContent = `${activeIssues.length} books`;

    if (activeIssues.length === 0) {
        container.classList.add('hidden');
        noIssues.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    noIssues.classList.add('hidden');

    container.innerHTML = '';
    activeIssues.forEach(issue => {
        const overdue = isOverdue(issue.returnDate);
        const element = document.createElement('div');
        element.className = `p-4 rounded-xl border-2 ${
            overdue ? 'border-destructive/30 bg-destructive/5' : 'border-border'
        }`;

        element.innerHTML = `
            <div class="flex items-start justify-between gap-3">
                <div class="flex-1">
                    <p class="font-semibold text-foreground">${issue.bookName}</p>
                    <p class="text-sm text-muted-foreground">${issue.studentName}</p>
                    <div class="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <i data-lucide="calendar" class="h-3 w-3"></i>
                        Due: ${new Date(issue.returnDate).toLocaleDateString()}
                    </div>
                </div>
                ${overdue ? '<span class="px-2 py-1 rounded-full text-xs font-bold bg-destructive/10 text-destructive">OVERDUE</span>' : ''}
            </div>
        `;

        container.appendChild(element);
    });
}

function renderReturnedBooks() {
    const returnedBooks = issuedBooks.filter(i => i.isReturned);
    const container = document.getElementById('returned-books-list');
    const noReturns = document.getElementById('no-returned-books');
    const count = document.getElementById('returned-books-count');

    count.textContent = `${returnedBooks.length} total`;

    if (returnedBooks.length === 0) {
        container.classList.add('hidden');
        noReturns.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    noReturns.classList.add('hidden');

    container.innerHTML = '';
    returnedBooks.slice(0, 5).forEach(issue => {
        const element = document.createElement('div');
        element.className = 'p-4 rounded-xl border-2 border-border';

        element.innerHTML = `
            <div class="flex items-start justify-between gap-3">
                <div>
                    <p class="font-semibold text-foreground">${issue.bookName}</p>
                    <p class="text-sm text-muted-foreground">${issue.studentName}</p>
                    <div class="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>Returned: ${issue.returnedOn ? new Date(issue.returnedOn).toLocaleDateString() : 'N/A'}</span>
                        <span>Condition: ${issue.condition || 'N/A'}</span>
                    </div>
                </div>
                <i data-lucide="check-circle" class="h-5 w-5 text-success flex-shrink-0"></i>
            </div>
        `;

        container.appendChild(element);
    });
}

function renderCategoryStats() {
    const categoryStats = getCategoryStats();
    const container = document.getElementById('category-stats');

    container.innerHTML = '';
    Object.entries(categoryStats).forEach(([category, count]) => {
        const element = document.createElement('div');
        element.className = 'p-4 rounded-xl bg-muted/50 text-center transition-all hover:bg-muted';

        element.innerHTML = `
            <p class="text-2xl font-bold text-foreground">${count}</p>
            <p class="text-sm text-muted-foreground">${category}</p>
        `;

        container.appendChild(element);
    });
}

// Initialization
function initializeApp() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Initialize home page
    showPage('home');
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Global event listeners
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBookModal();
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuButton = e.target.closest('button');
    
    if (!mobileMenu.classList.contains('hidden') && 
        !mobileMenu.contains(e.target) && 
        (!menuButton || !menuButton.onclick?.toString().includes('toggleMobileMenu'))) {
        toggleMobileMenu();
    }
});

// Export functions for global access
window.showPage = showPage;
window.toggleMobileMenu = toggleMobileMenu;
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;
window.toggleFilters = toggleFilters;
window.clearFilters = clearFilters;
window.resetIssueForm = resetIssueForm;
window.resetReturnForm = resetReturnForm;
window.initializeApp = initializeApp;