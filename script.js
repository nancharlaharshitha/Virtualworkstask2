function generateCard(){

    let name =
        document.getElementById("name").value;

    let bio =
        document.getElementById("bio").value;

    let image =
        document.getElementById("image").value;

    fetch('/profile',{

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            name:name,
            bio:bio,
            image:image
        })

    })

    .then(response=>response.json())

    .then(data=>{

        document.getElementById("cardName")
        .innerText = data.name;

        document.getElementById("cardBio")
        .innerText = data.bio;

        document.getElementById("cardImage")
        .src = data.image;

    });

}