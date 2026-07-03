console.log("DOW fully integrated!");

fetch("images/emily_willis.png")
    .then(response => {
        if (response.ok) {
            console.log("file1.png exists");
        } else {
            console.log("file1.png does not exist");
        }
    })
    .catch(() => {
        console.log("Error checking file.");
    });