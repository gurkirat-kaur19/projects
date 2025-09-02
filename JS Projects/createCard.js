function createCard(title , cName , views , monthsOld , duration, thumbnail){
    // Finish this function
    let viewStr  
    if( views<1000000){
        viewStr = views ;
    }
    else if( views >10000000){
        viewStr = views/1000000 + "M";
    } 
    else{
        viewStr = views/1000 + "K";
    }
    let html = ` <div class="card">
    <div class="image">
        <img src="${thumbnail}" alt="">
          <div class="capsule">${duration} </div>
    </div>
    <div class="text">
        <h1>${title}</h1>
        <p>${cName} . ${viewStr} views . ${monthsOld} months ago</p>
    </div>
     </div>`
document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML + html
    }

    createCard("Installing VS Code & How website Work | Sigma Web Devlopment - Tutorial #1" , "CodeWithHarry" , 560000 , 7 , "31:02" , "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCKktmHuXV_macV6MoUwhKxwzXJ7w")
 
