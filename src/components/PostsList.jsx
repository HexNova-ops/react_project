import Post from './Post';
import NewPost from './NewPost';
import classes from './PostsList.module.css';

function PostsList() {
  return (
    <>
    <NewPost />
    <ul className={classes.posts}>
      <Post author="Precious" body="React is awesome" />
      <Post author="Ebube" body="Check out my new post!" />
    </ul>
    </>
  );
}
 
export default PostsList;