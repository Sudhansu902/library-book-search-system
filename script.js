let books = [
    {title: "Algorithms", shelf: "A1"},
    {title: "Computer Networks", shelf: "B3"},
    {title: "Data Structures", shelf: "A2"},
    {title: "Operating Systems", shelf: "C1"},
    {title: "Python Programming", shelf: "B2"}
];

// Sort function
function sortBooks() {
    books.sort((a, b) => a.title.localeCompare(b.title));
}

sortBooks();

// Linear Search
function linearSearch(target) {
    for (let i = 0; i < books.length; i++) {
        if (books[i].title.toLowerCase() === target.toLowerCase()) {
            return books[i];
        }
    }
    return null;
}

// Binary Search
function binarySearch(target) {
    let left = 0;
    let right = books.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (books[mid].title.toLowerCase() === target.toLowerCase()) {
            return books[mid];
        }
        else if (books[mid].title.toLowerCase() < target.toLowerCase()) {
            left = mid + 1;
        }
        else {
            right = mid - 1;
        }
    }
    return null;
}

// Search Function
function searchBook() {
    let input = document.getElementById("searchInput").value.trim();
    let resultDiv = document.getElementById("result");

    if (input === "") {
        resultDiv.innerHTML = "⚠ Enter book title";
        return;
    }

    let start1 = performance.now();
    let linearResult = linearSearch(input);
    let end1 = performance.now();

    let start2 = performance.now();
    let binaryResult = binarySearch(input);
    let end2 = performance.now();

    if (binaryResult) {
        resultDiv.innerHTML =
            "✅ Book Found! <br>" +
            "Shelf: " + binaryResult.shelf + "<br><br>" +
            "Linear Time: " + (end1 - start1).toFixed(4) + " ms<br>" +
            "Binary Time: " + (end2 - start2).toFixed(4) + " ms";
    } else {
        resultDiv.innerHTML = "❌ Book Not Found";
    }
}

// Add Book
function addBook() {
    let title = document.getElementById("newTitle").value.trim();
    let shelf = document.getElementById("newShelf").value.trim();

    if (title === "" || shelf === "") {
        alert("Enter title and shelf");
        return;
    }

    books.push({title: title, shelf: shelf});
    sortBooks();
    alert("Book Added Successfully!");
}

// Remove Book
function removeBook() {
    let title = document.getElementById("removeTitle").value.trim();

    books = books.filter(book =>
        book.title.toLowerCase() !== title.toLowerCase()
    );

    alert("Book Removed (if existed)");
}