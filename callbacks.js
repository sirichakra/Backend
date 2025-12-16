function getUserDetails(id, callback){
    console.log("Getting user details by userid", id);
    callback({userRoll: "456"})
}

function getUserSubjects(userRoll, callback){
    console.log("Getting user subjects by roll number", userRoll);
    callback({subid : "Maths"})
}

function getUserMarks(userSubid){
    console.log("Getting user marks by subject id", userSubid);
}

getUserDetails("123", function(userRoll){
    getUserSubjects(userRoll, function(userSubid){
        getUserMarks(userSubid)
    })
});
