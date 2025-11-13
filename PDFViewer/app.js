 const url = '../Docs/handbooks.pdf'

 let pdfDoc = null,
 pageNum = 1,
 pageIsRendering =false,
 pageNumIsPending = null;

 const scale = 1,
 canvas = document.querySelector('#pdf-render'),
 ctx = canvas.getContext('2d');

// Render the Page

const renderPage = num =>{
    pageIsRendering = true;
    // get page
    pdfDoc.getPage(num).then(page =>{
        // set scale
        // console.log(page)
        const viewport= page.getViewport({scale});
        console.log(viewport)
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        const renderCtx = {
            canvasContext: ctx,
            viewport
        }
        page.render(renderCtx).promise.then(() =>{
            pageIsRendering = false;

            if(pageNumIsPending !== null){
                renderPage(pageNumIsPending);
                pageNumIsPending = null
            }
        })

        // output current page

        document.querySelector('#page-num').textContent = num
    })
}

// check for page rendering

const queueRenderPage = num =>{
    if(pageIsRendering){
        pageNumIsPending = num;
    }else{
        renderPage(num)
    }
}

// show previousPage

const showPrevPage = () =>{
    if(pageNum <= 1){
        return;
    }
    // console.log(pageNum)
    pageNum--;
    queueRenderPage(pageNum)
}
// show NextPage

const showNextPage = () =>{
    if(pageNum >= pdfDoc.numPages){
        return
    }

    pageNum++;
    queueRenderPage(pageNum)
}

// set the work source

pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js';
// Get Document

// we have access to the pdfjsLib object since we use the cdn which we link to our script in the html
pdfjsLib.getDocument(url).promise.then(pdfDoc_ =>{
    pdfDoc = pdfDoc_
    document.querySelector('#page-count').textContent = pdfDoc.numPages;
    renderPage(pageNum)
})

.catch(err =>{
    // Dispaly error
    const div = document.createElement('div')
    div.className = 'error'
    div.appendChild(document.createTextNode(err.message));
    document.querySelector('body').insertBefore(div, canvas)

    // remove to bar

    document.querySelector('.top-bar').style.display = "none"
})

// button event

document.getElementById('prev-page').addEventListener('click', showPrevPage)
document.querySelector('#next-page').addEventListener('click', showNextPage)
