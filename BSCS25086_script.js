window.onload=function welcome(){;
    alert("Welcome to our website! Happy Shopping!");
}

document.getElementById("year").textContent=new Date().getFullYear();

function stock(id)
{
    let check = document.getElementById(id).textContent;
    if (check.includes('In Stock'))
    {
        alert ("Item is out of stock");
    }
    else
    {
        alert ("Item is in stock");
    }
}

function validateForm()
 {
    let name = document.getElementById("name").value;     
    let email = document.getElementById("email").value;  
    let contact = document.getElementById("contact").value;  
    let location = document.getElementById("location").value;  
    
    if (name === "" || email === "" || contact === "" || location ==="")
     {
         alert("All fields must be filled out!");
         return false;
     }
     if (email.indexOf("@")===-1||email.indexOf(".")===-1)
     {
        alert("Please enter a valid email.");
        return false;
     }
     else
     {
        alert("Form submitted succesfully.")
        return true;
     }
 }

    