/* ---------------- SLIDER ---------------- */
let images=[
 "https://picsum.photos/1200?1",
 "https://picsum.photos/1200?2",
 "https://picsum.photos/1200?3"
];

let i=0;

function startSlider(){
  let slide=document.getElementById("slide");
  if(!slide) return; // error avoid

  setInterval(()=>{
    slide.src=images[i];
    i=(i+1)%images.length;
  },3000);
}

startSlider();

/* ---------------- CATEGORY ---------------- */
function showCategory(type){
  let content=document.getElementById("categoryContent");
  if(!content) return;

  if(type==="trekking"){
    content.innerHTML=`
      <h2>Trekking Adventures</h2>
      <video controls width="300">
        <source src="https://www.w3schools.com/html/mov_bbb.mp4">
      </video>
      <img src="https://picsum.photos/400?trek1">
      <img src="https://picsum.photos/400?trek2">
    `;
  }

  if(type==="surfing"){
    content.innerHTML=`
      <h2>Surfing Experience</h2>
      <video controls width="300">
        <source src="https://www.w3schools.com/html/movie.mp4">
      </video>
      <img src="https://picsum.photos/400?surf1">
      <img src="https://picsum.photos/400?surf2">
    `;
  }

  if(type==="camping"){
    content.innerHTML=`
      <h2>Camping Nights</h2>
      <video controls width="300">
        <source src="https://www.w3schools.com/html/mov_bbb.mp4">
      </video>
      <img src="https://picsum.photos/400?camp1">
      <img src="https://picsum.photos/400?camp2">
    `;
  }

  content.style.display="block";
}

/* ---------------- BOOKING ---------------- */
let selectedTrip="";
let selectedAmount=0;

function openForm(name,price){
  selectedTrip=name;
  selectedAmount=price;

  let modal=document.getElementById("modal");
  let title=document.getElementById("tripName");

  if(modal && title){
    title.innerText=name;
    modal.style.display="flex";
  }
}

function closeForm(){
  let modal=document.getElementById("modal");
  if(modal) modal.style.display="none";
}

function goPayment(e){
  e.preventDefault();
  closeForm();

  let pay=document.getElementById("paymentModal");
  let amt=document.getElementById("amount");

  if(pay && amt){
    amt.innerText="Amount: ₹"+selectedAmount;
    pay.style.display="flex";
  }
}

function confirmBooking(){
  let pay=document.getElementById("paymentModal");
  let success=document.getElementById("successBox");

  if(pay) pay.style.display="none";
  if(success){
    success.style.display="block";
    document.getElementById("finalTrip").innerText=
      selectedTrip+" booked successfully!";
  }
}

function closeSuccess(){
  let s=document.getElementById("successBox");
  if(s) s.style.display="none";
}

/* ---------------- CONTACT VALIDATION ---------------- */
function validateForm(e){
  e.preventDefault();
  let name=document.getElementById("name").value;
  let email=document.getElementById("email").value;

  if(name===""||email===""){
    alert("Fill all fields");
  }else if(!email.includes("@")){
    alert("Invalid email");
  }else{
    alert("Message Sent!");
  }
}

/* START JOURNEY BUTTON */
function goTrips(){
  window.location.href = "trips.html";
}