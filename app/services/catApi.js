import axios from "axios";
import { captions, comments, locations, storyUsers, tags } from "../data/mockData";

export async function getCatPosts() {
  const response = await axios.get(
    "https://api.thecatapi.com/v1/images/search?limit=18"
  );

  const posts = response.data.map((cat, index) => {
    const username = storyUsers[index % storyUsers.length];

    return {
      id: cat.id,
      image: cat.url,
      avatar: cat.url,
      username: username,
      location: locations[index % locations.length],
      caption: captions[index % captions.length],
      likes: Math.floor(Math.random() * 900) + 100,
      date: "Hace unas horas",
      comments: comments.slice(0, 3),
      tags: tags.slice(0, 3),
    };
  });

  return posts;
}