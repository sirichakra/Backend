function getUserDetails(id){
    return new Promise((resolve, reject) => {
        console.log("Fun1 Called")
        setTimeout
        resolve({userRoll: "456"});
    })
}

function getUserSubjects(userRoll){
    return new Promise((resolve, reject) => {
        console.log("Fun2 Called")
        resolve({userSubid: "Maths"});
    })
}

function getUserMarks(userSubid){
    return new Promise((resolve, reject) => {
        console.log("Fun3 Called")
        resolve("Getting user marks with subject id", userSubid)
    })
}

getUserDetails("123").then(result => {
    return getUserSubjects(result.userRoll)
}).then(result => {
    return getUserMarks(result.userSubid)
}).then(result => console.log(result))
.catch(error => console.log(error))