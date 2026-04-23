function HomeResponse(req,res){

    const payload ={
    name: "Venkatesh Goud",
    age: 25,
    city: "Hyderabad"
}
    res.json(payload);
}

function AboutResponse(req,res){
    res.send("This is the about page");
}

module.exports = {
    HomeResponse,
    AboutResponse
};