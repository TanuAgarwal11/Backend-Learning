// console.log("I am learning backend...");

// Express.js server
require('dotenv').config(); // to use dotenv
const express = require("express");
const app = express();
// const port = 3000;

const githubData = {
  "login": "TanuAgarwal11",
  "id": 185950126,
  "node_id": "U_kgDOCxVfrg",
  "avatar_url": "https://avatars.githubusercontent.com/u/185950126?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/TanuAgarwal11",
  "html_url": "https://github.com/TanuAgarwal11",
  "followers_url": "https://api.github.com/users/TanuAgarwal11/followers",
  "following_url": "https://api.github.com/users/TanuAgarwal11/following{/other_user}",
  "gists_url": "https://api.github.com/users/TanuAgarwal11/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/TanuAgarwal11/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/TanuAgarwal11/subscriptions",
  "organizations_url": "https://api.github.com/users/TanuAgarwal11/orgs",
  "repos_url": "https://api.github.com/users/TanuAgarwal11/repos",
  "events_url": "https://api.github.com/users/TanuAgarwal11/events{/privacy}",
  "received_events_url": "https://api.github.com/users/TanuAgarwal11/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Tanu Agarwal",
  "company": null,
  "blog": "",
  "location": "Greater Noida",
  "email": null,
  "hireable": null,
  "bio": "Aspiring Software Engineer\r\nC++ • Data Structures & Algorithms\r\nLearning one problem at a time 🚀",
  "twitter_username": null,
  "public_repos": 12,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-10-22T16:10:47Z",
  "updated_at": "2026-07-01T06:31:28Z"
}

app.get('/home', (req, res) => {
  res.send("Hello! It is a home page");
});

app.get('/twitter', (req, res)=>{
    res.send("I am Tanu Agarwal");
});

app.get('/login', (req, res)=>{
    res.send('<center><h1>You Can Login Here</h1></center>');
});

app.get('/githubdata', (req, res)=>{
    res.json(githubData);
});

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });

app.listen(process.env.PORT, ()=>{
    console.log(process.env.PORT);
    console.log(`Example app listening on port ${process.env.PORT}`);
});