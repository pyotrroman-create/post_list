
import axios from "axios";

import { useEffect, useState } from "react";

const BASE_URL = "https://6a4be28af5eab0bb6b639e89.mockapi.io";
function App() {
  const [posts, setPosts] = useState([]);
  const getPosts = async () => {
    try {
      const response = await axios(`${BASE_URL}/posts`);
      setPosts(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getPosts();
  }, []);
  if (posts.length === 0) {
    return <p>There is no posts!</p>;
  }
  return (
    <div>
      {posts.map((post) => {
        return (
          <div key={post.id}>
            <h2>{post.id}</h2>
            <h3>{post.title}</h3>
            <p>{post.text}</p>
          </div>
        );
      })}
    </div>
  );
}
export default App;