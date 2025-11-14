const iplTeams = [
  {
    teamName: "CSK",
    fullName: "Chennai Super Kings",
    primaryColor: "#F9CD05",
    secondaryColor: "#1F4EA3",
    captain: "Ruturaj Gaikwad",
  },
  {
    teamName: "MI",
    fullName: "Mumbai Indians",
    primaryColor: "#004BA0",
    secondaryColor: "#D1AB3E",
    captain: "Hardik Pandya",
  },
  {
    teamName: "RCB",
    fullName: "Royal Challengers Bengaluru",
    primaryColor: "#D71920",
    secondaryColor: "#000000",
    captain: "Faf du Plessis",
  },
  {
    teamName: "KKR",
    fullName: "Kolkata Knight Riders",
    primaryColor: "#3A225D",
    secondaryColor: "#D4A82C",
    captain: "Shreyas Iyer",
  },
  {
    teamName: "RR",
    fullName: "Rajasthan Royals",
    primaryColor: "#EA1A8E",
    secondaryColor: "#004BA0",
    captain: "Sanju Samson",
  },
  {
    teamName: "SRH",
    fullName: "Sunrisers Hyderabad",
    primaryColor: "#F26522",
    secondaryColor: "#000000",
    captain: "Pat Cummins",
  },
  {
    teamName: "DC",
    fullName: "Delhi Capitals",
    primaryColor: "#17479E",
    secondaryColor: "#ED1B24",
    captain: "Rishabh Pant",
  },
  {
    teamName: "PBKS",
    fullName: "Punjab Kings",
    primaryColor: "#D71920",
    secondaryColor: "#B4975A",
    captain: "Shikhar Dhawan",
  },
  {
    teamName: "GT",
    fullName: "Gujarat Titans",
    primaryColor: "#1B2133",
    secondaryColor: "#B4975A",
    captain: "Shubman Gill",
  },
  {
    teamName: "LSG",
    fullName: "Lucknow Super Giants",
    primaryColor: "#0057B7",
    secondaryColor: "#F58220",
    captain: "KL Rahul",
  },
];

let btn = document.querySelector("button");
let main = document.querySelector('main');
let teamFullName = document.querySelector("#teamFullName");
let shortName = document.querySelector('#shortName');
let captan = document.querySelector('p');

btn.addEventListener('click',function(){
    let a = Math.floor(Math.random() * iplTeams.length);

    main.style.backgroundColor = `${iplTeams[a].primaryColor}`;
    teamFullName.innerText = `${iplTeams[a].fullName}`;
    
   let b = shortName.innerHTML = `${iplTeams[a].teamName}`;
   console.log(b)
    teamFullName.style.color = `${iplTeams[a].secondaryColor}`;
    captan.textContent = `${iplTeams[a].captain}`;

})
