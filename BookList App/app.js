// My javascript 
// var submit = document.getElementById('btn-start')
// var title = document.getElementById('title-text')
// var author = document.getElementById('author-text')
// var isbn = document.getElementById('isbn-text')
// var list = document.querySelector('.list')
// var btn = document.querySelector('#add-task')

// submit.addEventListener('click', function(e){
//     e.preventDefault();
//     // title section
//     const newList = document.createElement('p')
//     newList.textContent = title.value;
//     newList.classList.add('title-list')
//     var titleList = document.querySelector(".new-title-list")
//     titleList.appendChild(newList)
//     if(newList.innerHTML.trim() != ""){
//         list.style.backgroundColor = 'rgb(206, 203, 203)'
//         list.style.boxShadow ='0 0 3px rgba(24, 18, 18, 1)'
//     }
//     // Author section
//     const newAuthor = document.createElement('p')
//     newAuthor.textContent = author.value
//     var createAuthor = document.querySelector('.new-author')
//     createAuthor.appendChild(newAuthor);
//     newAuthor.classList.add('title-list')

//     //  ISBN Section
//     const newIsbn = document.createElement('p')
//     newIsbn.textContent = isbn.value;
//     var createIsbn = document.querySelector('.new-isbn');
//     createIsbn.appendChild(newIsbn)
//     newIsbn.classList.add('title-list')

//     // button side
//     const cancleBtn = document.createElement('i')
//     cancleBtn.setAttribute('class', 'fa-solid fa-plus')
//     // btn.classList.add('isbn-list')
    
//     cancleBtn.style.margin = "10px";
//     cancleBtn.style.padding = '5px'
//     cancleBtn.style.width = '30px'
//     cancleBtn.style.backgroundColor = 'white'
//     cancleBtn.style.display = 'flex'
//     btn.appendChild(cancleBtn)
//     if(cancleBtn.innerHTML.trim() =! ''){
//         cancleBtn.style.display = 'none'
//     }

// })

// 

// Tutorial from the video



// Book Class: Represent a Book

class Book{
    constructor(title, author,isbn){
        this.title = title;
        this.author = author;
        this.isbn = isbn; 
    }
}

// UI class: Handle UI task
class UI{
    static displayBooks(){

        const books = Store.getBooks();
        
        // c onsole.log(books)
        books.forEach((book) => UI.addBookToList(book))

    }

    static addBookToList(book){
        const list = document.querySelector('#book-List');
        const row = document.createElement('tr')
        row.innerHTML = `<td>${book.title}</td> 
                        <td>${book.author}</td> 
                        <td>${book.isbn}</td>
                        <td><a href"#" class ="btn btn-danger btn-sm delete" >X</a></td>`
        list.appendChild(row);

    }

    static deleteBook(el){
        if(el.classList.contains('delete')){
            el.parentElement.parentElement.remove()
        }
    }

    static showAlert(message, className){
        const div = document.createElement('div');
        div.className = `alert alert-${className}`
        div.appendChild(document.createTextNode(message))
        const container = document.querySelector('.container');
        const form = document.querySelector('#book-form');
        container.insertBefore(div, form);
        // Vanish alert in 3 sec
        setTimeout(() => document.querySelector('.alert').remove(), 3000);
    }

    static clearField(){
        document.querySelector('#title').value = ''
        document.querySelector('#author').value = ''
        document.querySelector('#isbn').value = ''
    }

}

// Store Class: Handle Storage

class Store{
   static getBooks(){
    let books
    if(localStorage.getItem('books') === null){
        books = [];
    }else{
        books = JSON.parse(localStorage.getItem('books'))
    }
    return books
    }
    static addBook(book){
        const books = Store.getBooks();
        books.push(book);
        localStorage.setItem('books', JSON.stringify(books))
    }
   static removeBook(isbn){
         const books = Store.getBooks()
         books.forEach((book, index) => {
            if(book.isbn === isbn){
                books.splice(index, 1);
            }
         });
         localStorage.setItem('books', JSON.stringify(books))
    }

}

// Event: Display Book

document.addEventListener("DOMContentLoaded", UI.displayBooks)



// Event: add a Book
document.querySelector('#book-form').addEventListener('submit', 
    e => {
        // prevent actual submit
        e.preventDefault();
        // console.log("hellos")
        // get the form values
        const title = document.querySelector('#title').value;
        const author = document.querySelector('#author').value;
        const isbn = document.querySelector('#isbn').value;
    // validates
    if(title === '' || author === '' || isbn === ''){
        UI.showAlert('Please fill in all fields', 'danger')
             }else{
          // Instatiate book
        const book = new Book(title, author, isbn)
        // console.log(book)
        // Add to UI
        UI.addBookToList(book);

        // Add book to local storage
        Store.addBook(book)
        // Sucess message
        UI.showAlert('Book Added', 'success')

        // clear field
        UI.clearField();
    }})
      

//     });

// // Event: Remove a Book
document.querySelector('#book-List').addEventListener('click', 
    e => {
        // Remove book from UI
        UI.deleteBook(e.target)
        // Remove Book from store
        Store.removeBook(e.target.parentElement.previousElementSibling.textContent)
         // Sucess message for removing book
        UI.showAlert('Book Removed', 'success')
    }
)