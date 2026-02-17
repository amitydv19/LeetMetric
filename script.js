document.addEventListener("DOMContentLoaded", function(){
    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgresscircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easylebel = document.getElementById("easy-lebel");
    const mediumlebel = document.getElementById("medium-lebel");
    const hardLebel = document.getElementById("hard-lebel");
    const eacardStatsContainer = document.querySelector(".stats-cards");

    function validateUsername(userbane){
        if(username.trim() == ""){
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-] {1,15}$/;
        const isMatching =  regex.test(username);
        if(!isMatching){
            alert("Invalid Username");
        }
        return isMatching;
    }

    async function fetchUserDetails(username) {
        const url = 'https://leetcode.com/graphql'
        try{

            searchButton.textContent = "Searching...";
            searchButton.disabled=true;

            const response = await fetch(url);
            if(!response.ok) {
                throw new Error("Unable to fetch the user deatils")
            }
            const data = await response.json();
            console.log("Logging data", data);
        }
        catch(error){
            statsContainer.innerHTML = <p>No Data Found</p>
        }
        finally{

        }
    }

    searchButton.addEventListener('click', function(){
        const username = usernameInput.value;
        console.log("loggin username:", username);
        if(validateUsername(username)){
            fetchUserDetails(username);
        }
    })
})