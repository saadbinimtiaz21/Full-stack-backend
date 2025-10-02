//here the app is production ready
import { configDotenv } from "dotenv";
configDotenv();
// require('dotenv').config();
import express from "express";
const app = express();
const port = 3010;

const githubdata = {
  "login": "saadbinimtiaz21",
  "id": 121098699,
  "node_id": "U_kgDOBzfRyw",
  "avatar_url": "https://avatars.githubusercontent.com/u/121098699?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/saadbinimtiaz21",
  "html_url": "https://github.com/saadbinimtiaz21",
  "followers_url": "https://api.github.com/users/saadbinimtiaz21/followers",
  "following_url": "https://api.github.com/users/saadbinimtiaz21/following{/other_user}",
  "gists_url": "https://api.github.com/users/saadbinimtiaz21/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/saadbinimtiaz21/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/saadbinimtiaz21/subscriptions",
  "organizations_url": "https://api.github.com/users/saadbinimtiaz21/orgs",
  "repos_url": "https://api.github.com/users/saadbinimtiaz21/repos",
  "events_url": "https://api.github.com/users/saadbinimtiaz21/events{/privacy}",
  "received_events_url": "https://api.github.com/users/saadbinimtiaz21/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Muhammad Saad Bin Imtiaz",
  "company": "Muhammad Ali Jinnah University",
  "blog": "",
  "location": "Karachi,pakistan",
  "email": null,
  "hireable": null,
  "bio": "Learner",
  "twitter_username": "saadbinimtiaz1",
  "public_repos": 3,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2022-12-20T11:09:34Z",
  "updated_at": "2025-10-02T12:21:38Z"
}  
// get response and connect
app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/youtube", (re, res) => {
  res.send("saadbinimtiaz1");
});
//tip!! whenever you create new server you have to restart the production server
app.get("/login", (req, res) => {
  res.send("<h1>you are login to page</h1>");
});
app.get("/twitter", (req, res) => {
  res.send("<h2>directing to twitter</h2>");
});
app.get("/githubmsb" , (req , res)=>{
    res.json(githubdata);
})

// now to listen that request coming is open for invite
app.listen(process.env.PORT, () => {
  console.log(`Example app is listening ${port}`);
});

// console.log("Saad is learning node js with express")
