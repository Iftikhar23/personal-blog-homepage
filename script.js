let menu= document.querySelector('#menu-bars');
let navbar=document.querySelector('.navbar');

menu.onclick=()=>{
menu.classList.toggle('fa-times');
navbar.classList.toggle('active');
searchIcon.classList.remove('fa-times');
searchForm.classList.remove('active');
}

let searchIcon= document.querySelector('#search-icon');
let searchForm=document.querySelector('.search-form');

searchIcon.onclick=()=>{
searchIcon.classList.toggle('fa-times');
searchForm.classList.toggle('active');
menu.classList.remove('fa-times');
navbar.classList.remove('active');

}

window.onscroll=()=>{
menu.classList.remove('fa-times');
navbar.classList.remove('active');
searchIcon.classList.remove('fa-times');
searchForm.classList.remove('active');
}

let postPerPage=3;
let currentPage=1;

let cards=document.querySelectorAll(".post");

function displayCards(){
    let start=(currentPage-1)*postPerPage;

    let end=start + postPerPage;
    cards.forEach((card,index)=>{
        card.style.display=(index>=start && index< end)?"block" : "none";
    });
}

function nextPage(){
    if(currentPage<Math.ceil(cards.length/postPerPage)){
        currentPage++;
        displayCards();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
         displayCards();
    }
}
displayCards();

// category logic

const buttons=document.querySelectorAll('#filter-button button');
const posts= document.querySelectorAll('.post');
let heading = document.querySelector('#category-heading');

buttons.forEach(btn=>{
    btn.addEventListener('click',()=>{
        const category=btn.getAttribute('data-category');

        posts.forEach(post=>{
            if(post.getAttribute('data-category')===category){
                post.style.display="block";
            }
            else
            {
                 post.style.display = "none";
            }
        });
        heading.textContent=category + " Blogs"
    });
});
// contact form
 document.getElementById("contact").addEventListener("submit",function(event){
            event.preventDefault();

            let firstName=document.getElementById("name").value.trim();
            let phoneNumber=document.getElementById("number").value.trim();
            let email=document.getElementById("email").value.trim();
            let subject=document.getElementById("subject").value.trim();
            let message=document.getElementById("message").value.trim();

            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if(!firstName||!phoneNumber||!email||!subject||!message){
                alert("Please fill out all fields.")
            }
            if(!emailPattern.test(email)){
                alert("please enter a valid email address");
                return;
            }

             alert("Form submitted successfully!");
    this.submit();
        })
