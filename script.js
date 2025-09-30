

const cameraFeed = document.getElementById("cameraFeed");
navigator.mediaDevices.getUserMedia({video: true})
.then(stream => {
    cameraFeed.srcObject = stream;
})
.catch(error => {
    console.error(" Oops, Error accessing camera:", error);

});



// let video = document.querySelector("#cameraFeed");

// if(navigator.mediaDevices.getUserMedia){
//     navigator.mediaDevices.getUserMedia({ video:true
//         .then(function(stream){
//         video.srcObject = stream;
//     })
//     .catch(function (error) {

//         console.log("Oops, Something went wrong!");
        
//     })

//     });
// }