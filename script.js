const myLibrary = [];

function Book(title, author, pages, readStatus) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.readStatus = readStatus;
}

Book.prototype.info = function() {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.readStatus}`;
}

function addBookToLibrary(title, author, pages, readStatus) {
    const book = {"book": new Book(title, author, pages, readStatus),
                  "id": crypto.randomUUID()
    };
    myLibrary.push(book);
}

function onAddBookClicked() {
    openModal();
}

function openModal() {
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
    addForm.reset();
}

const addBookButton = document.getElementById('add-book');
const modal = document.getElementById('modal');
const closeModalButton = document.getElementById('close-modal');
const addForm = document.getElementById('add-form');
const table = document.querySelector('.library-items');

addBookButton.addEventListener("click", onAddBookClicked);

closeModalButton.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = addForm.title.value.trim();
    const author = addForm.author.value.trim();
    const pages = addForm.pages.value;
    const read = addForm.readStatus.checked ? 'Read' : 'Not read yet';
    addBookToLibrary(title, author, pages, read);
    renderLibrary();
    closeModal();
});

function renderLibrary() {
    let html = `<thead><tr><th>Title</th><th>Author</th><th>Pages</th><th>Read</th><th>Actions</th></tr></thead><tbody>`;
    myLibrary.forEach(item => {
        const b = item.book;
        html += `<tr data-id="${item.id}">`;
        html += `<td>${escapeHtml(b.title)}</td>`;
        html += `<td>${escapeHtml(b.author)}</td>`;
        html += `<td>${escapeHtml(b.pages)}</td>`;
        html += `<td>${escapeHtml(b.readStatus)}</td>`;
        html += `<td><button class="toggle-read">Toggle Read</button> <button class="delete-book">Delete</button></td>`;
        html += `</tr>`;
    });
    html += `</tbody>`;
    table.innerHTML = html;

    table.querySelectorAll('.delete-book').forEach(btn=>{
        btn.addEventListener('click', (e)=>{
            const id = e.target.closest('tr').dataset.id;
            deleteBook(id);
        });
    });
    table.querySelectorAll('.toggle-read').forEach(btn=>{
        btn.addEventListener('click', (e)=>{
            const id = e.target.closest('tr').dataset.id;
            toggleRead(id);
        });
    });
}

function deleteBook(id) {
    const idx = myLibrary.findIndex(x => x.id === id);
    if (idx > -1) myLibrary.splice(idx,1);
    renderLibrary();
}

function toggleRead(id) {
    const item = myLibrary.find(x => x.id === id);
    if (!item) return;
    item.book.readStatus = item.book.readStatus === 'Read' ? 'Not read yet' : 'Read';
    renderLibrary();
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]);
}

// initial render
renderLibrary();
