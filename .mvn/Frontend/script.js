
const API = "http://localhost:5070/api/books";

const form = document.getElementById("bookForm");
const table = document.getElementById("bookTable");
const message = document.getElementById("message");

// Display message
function showMessage(text, color = "green") {
    message.innerText = text;
    message.style.color = color;
}

// Get all books
async function getBooks() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to fetch books");
        }

        const books = await response.json();

        table.innerHTML = "";

        if (books.length === 0) {
            table.innerHTML =
                "<tr><td colspan='8'>No books available</td></tr>";
            return;
        }

        books.forEach(book => {
            table.innerHTML += `
                <tr>
                    <td>${book.bookId}</td>
                    <td>${escapeHTML(book.title)}</td>
                    <td>${escapeHTML(book.author)}</td>
                    <td>${escapeHTML(book.isbn)}</td>
                    <td>${escapeHTML(book.category)}</td>
                    <td>₹${book.price}</td>
                    <td>${book.availableCopies}</td>
                    <td>
                        <button class="edit-btn"
                            onclick="editBook(${book.bookId})">
                            Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deleteBook(${book.bookId})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        showMessage(error.message, "red");
        table.innerHTML =
            "<tr><td colspan='8'>Unable to load books</td></tr>";
    }
}

// Escape text before displaying it in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Add or update book
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("bookId").value;

    const book = {
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        isbn: document.getElementById("isbn").value,
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        availableCopies: Number(
            document.getElementById("availableCopies").value
        )
    };

    try {
        const response = await fetch(
            id ? `${API}/${id}` : API,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(book)
            }
        );

        if (!response.ok) {
            throw new Error("Operation failed. Check ISBN and server.");
        }

        showMessage(id ?
            "Book updated successfully!" :
            "Book added successfully!");

        resetForm();
        getBooks();

    } catch (error) {
        showMessage(error.message, "red");
    }
});

// Get book by ID and fill form for editing
async function editBook(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Book not found");
        }

        const book = await response.json();

        document.getElementById("bookId").value = book.bookId;
        document.getElementById("title").value = book.title;
        document.getElementById("author").value = book.author;
        document.getElementById("isbn").value = book.isbn;
        document.getElementById("category").value = book.category;
        document.getElementById("price").value = book.price;
        document.getElementById("availableCopies").value =
            book.availableCopies;

        document.getElementById("formTitle").innerText =
            "Update Book";

        document.getElementById("submitBtn").innerText =
            "Update Book";

        document.getElementById("cancelBtn").style.display =
            "block";

        window.scrollTo(0, 0);

    } catch (error) {
        showMessage(error.message, "red");
    }
}

// Delete book
async function deleteBook(id) {
    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete book");
        }

        showMessage("Book deleted successfully!");
        getBooks();

    } catch (error) {
        showMessage(error.message, "red");
    }
}

// Reset form
function resetForm() {
    form.reset();

    document.getElementById("bookId").value = "";

    document.getElementById("formTitle").innerText =
        "Add New Book";

    document.getElementById("submitBtn").innerText =
        "Add Book";

    document.getElementById("cancelBtn").style.display =
        "none";
}

// Load books when page opens
getBooks();
