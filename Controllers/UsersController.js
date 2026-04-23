const users = require('../users')

function UserbyGender(req,res){
    const queryParams = req.query;
    const filteredGender = queryParams.gender;
    const filteredName = queryParams.name;

    const filteredUsers = users.filter((user)=>{
        if(filteredGender && filteredName){
            return user.gender === filteredGender && user.name === filteredName
        } else if(filteredGender){
            return user.gender === filteredGender
        } else if(filteredName){
            return user.name === filteredName
        }
        return true
    })

    const payload = {
        status: "success",
        data: filteredUsers,
        size: filteredUsers.length
    }
    res.json(payload);
}

function getAllUsers(req,res){
    const payload = {
        status: "success",
        data: users,
        size: users.length
    }
    res.json(payload);
}

function UserByName(req,res){
    const name = req.params.name.trim().toLowerCase();
    const user = users.find((u) => u.name.toLowerCase() === name);
    if(user){
        res.json(user);
    } else {
        res.status(404).json({status: "error", message: "User not found"});
    }

}
module.exports = {
    UserbyGender,
    UserByName,
    getAllUsers
};