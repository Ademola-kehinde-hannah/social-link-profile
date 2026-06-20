const userProfileData = {
  name: "Ademola Kehinde Hannah",
  location: "Ogun, Nigeria",
  bio: '"Aspiring frontend developer"',
  avatar: "./profile.jpg",
  links: [
    { label: "GitHub", url: "https://github.com/Ademola-kehinde-hannah" },
    {
      label: "Frontend Mentor",
      url: "https://www.frontendmentor.io/profile/Ademola-kehinde-hannah",
    },
    { 
        label: "LinkedIn", 
        url: "https://linkedin.com/in/Ademola-kehinde-hannah" },
    { 
        label: "X",
         url: "https://x.com/AdemolaHannah1" },
    { 
        label: "Instagram", 
        url: "https://www.instagram.com/anna_ademola?igsh=anZzeW1jNTI3NXpq" },

  ],
};
document.getElementById("profile-img").src = userProfileData.avatar;
document.getElementById("name").innerHTML = userProfileData.name;
document.getElementById("location").innerHTML = userProfileData.location;
document.getElementById("bio").innerHTML = userProfileData.bio;
document.getElementById("github").href = userProfileData.links[0].url;
document.getElementById("frontend-mentor").href =
  userProfileData.links[1].url; 
document.getElementById("linkedin").href =
  userProfileData.links[2].url; 
document.getElementById("twitter/x").href =
  userProfileData.links[3].url; 
document.getElementById("instagram").href =
  userProfileData.links[4].url; 

