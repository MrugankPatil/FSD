// ==========================
// JavaScript DOM Operations
// ==========================

// Change text using getElementById and innerHTML
function changeText() {
    document.getElementById("main-title").innerHTML = "Text Changed Dynamically!";
  }
  
  // Change color using getElementsByClassName
  function changeColor() {
    let desc = document.getElementsByClassName("description")[0];
    desc.style.color = "green";
    desc.style.fontWeight = "bold";
    desc.innerHTML = "Color changed using DOM style property!";
  }
  
  // Change image source using getElementById
  function changeImage() {
    document.getElementById("main-image").src = "https://via.placeholder.com/300/09f/fff.png";
  }
  
  // Add a text node dynamically
  function addTextNode() {
    let newPara = document.createElement("p");
    let text = document.createTextNode("This text was added dynamically using DOM!");
    newPara.appendChild(text);
    newPara.className = "new-text";
    document.body.appendChild(newPara);
  }
  
  // Delete the last added node
  function deleteNode() {
    let nodes = document.getElementsByTagName("p");
    if (nodes.length > 2) {
      document.body.removeChild(nodes[nodes.length - 1]);
    }
  }
  
  // ==========================
  // jQuery Operations
  // ==========================
  $(document).ready(function() {
    // Change button text using jQuery
    $("#jqueryBtn").click(function() {
      $(this).text("Button Clicked!");
  
      // Change background using CSS property
      $("body").css("background-image", "linear-gradient(to right, #ffecd2, #fcb69f)");
  
      // Access HTML form data using jQuery
      let name = $("#username").val();
      let email = $("#useremail").val();
  
      // Add new attribute to image
      $("#main-image").attr("title", "Updated by jQuery!");
  
      // Display output
      $("#output").text(`Hello ${name}, your email is ${email}. (Data fetched using jQuery)`);
    });
  });
  