let videos = [
    { title: "Bharat Ki Khoj", link: "https://www.youtube.com/embed/4xDzrJKXOOY" },
    { title: "Indian Village Life", link: "https://www.youtube.com/embed/YQHsXMglC9A" },
    { title: "Motivational Talk in Hindi", link: "https://www.youtube.com/embed/w6QDrTn6pR8" },
    { title: "Cricket Best Moments", link: "https://www.youtube.com/embed/8ZtInClXe1Q" },
    { title: "Street Food India", link: "https://www.youtube.com/embed/WWB01IuMvzA" }
];

let container = document.getElementById("video-container");

videos.forEach(video => {
    let div = document.createElement("div");
    div.innerHTML = `
        <h3>${video.title}</h3>
        <iframe src="${video.link}" allowfullscreen></iframe>
    `;
    container.appendChild(div);
});