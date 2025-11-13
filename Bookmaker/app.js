//  Listeen for form submit

document.getElementById('myForm').addEventListener('submit', saveBookmark);

// SavebookMark
function saveBookmark(e){
    e.preventDefault();

    var siteName = document.getElementById("siteName").value
    var siteURL = document.getElementById("siteURL").value;

    if(!validate(siteName,siteURL)){
        return false
    }
   
// Object to be submited to local storage
    var bookmark = {
        name: siteName,
        url: siteURL
    }

    // // Local Storage Test: the local storage take in two parameter the key and the value
    // localStorage.setItem('test', 'helloWorld')
    // // to get an item in local storage pass the getItem function and pass in our key
    // console.log(localStorage.getItem('test'));
    // // to delete from local storage
    // localStorage.removeItem('test')

    // test if bookmark is null
    if(localStorage.getItem('bookmark') === null){
        // initialize an array
        var bookmarks = []
        // add to an array
        bookmarks.push(bookmark);
        // set to local storage
        localStorage.setItem('bookmark', JSON.stringify(bookmarks))
    }else{
        // Get Boolmarks from local storage
        var bookmarks = JSON.parse(localStorage.getItem("bookmark"))
        // add Bookmark to array
        bookmarks.push(bookmark);
        // reset back to local storage
        localStorage.setItem('bookmark', JSON.stringify(bookmarks))
    }

    // clear form input
    document.getElementById("myForm").reset()

    // re-fetch bookmarks
    fetchBoomark();

}



// Fetch Bookmarks

window.addEventListener('load', fetchBoomark);

function fetchBoomark(){
    var bookmarks = JSON.parse(localStorage.getItem('bookmark'))

    // get output id
    var bookMarksResults = document.getElementById("bookmarkResult")

    // build Output
    bookMarksResults.innerHTML = '';

    // loop through the bookmark in local storage and output them one by one

    bookmarks.forEach(bookmark => {
        var name = bookmark.name;
        var url = bookmark.url;
        bookMarksResults.innerHTML +=  `<div class="well jumbotron">
        <h3> ${name} 
        <a class="btn btn-default" target="_blank" href="${url}">visit</a>
        <a onclick="deleteBookmark('${url}')" class="btn btn-danger" href="#">Delete</a>
        </h3></div>` 
    });
}

// DeleteBookmark
function deleteBookmark(url){
    // Get bookmarks from storage
    var bookmarks = JSON.parse(localStorage.getItem('bookmark'))

    // loop thorugh bookmark

    bookmarks.forEach(bookmark =>{
        if(bookmark.url == url){
            // Remove from array
            bookmarks.splice(bookmark, 1)
        }
    })

    // Reset back to localstorage

    localStorage.setItem('bookmark', JSON.stringify(bookmarks))

    // re-fetch bookmarks

    fetchBoomark();
}


// form validation 

function validate(siteName, siteURL){
     if(!siteName || !siteURL){
        alert("Please fill in the form")
        return false;
    } 

    // Regex for url

    var expresion = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.[a-zA-Z]{2,})(:[0-9]{1,5})?(\/[^\s]*)?$/
    var regex = new RegExp(expresion);

    // check if the url 

    if(!siteURL.match(regex)){
        alert("please use a valid url");
        return false;
    }

    return true;
}