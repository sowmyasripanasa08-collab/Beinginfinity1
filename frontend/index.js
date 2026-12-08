const users = [
    {
        'name': 'John Doe',
        'gender': 'male',
        'image': 'john.png'
    },
    {
        'name': 'Jane Smith',
        'gender': 'female',
        'image': 'jane.png'
    }
];
var currentUserIndex = 0; 

function toggleUser() {
    if (currentUserIndex == 0) {
        currentUserIndex = 1;
    } else {
        currentUserIndex = 0;
    }


    const userimage=document.getElementById('user-image');
    userimage.src = users[currentUserIndex].image;
    document.getElementById('user-name').textContent = users[currentUserIndex].name;
    document.getElementById('user-gender').textContent = users[currentUserIndex].gender;
}
function randomUser() {
    fetch('https://randomuser.me/api/')
        .then(function(res){
            return res.json();
        })
        .then(function(data) {
            const userimage=document.getElementById('user-image');
            userimage.src = data.results[0].picture.large;
            document.getElementById('user-name').textContent = data.results[0].name.first + ' ' + data.results[0].name.last;
            document.getElementById('user-gender').textContent = data.results[0].gender;
        })
        .catch(function(err) {
            console.log(err);
        });
}