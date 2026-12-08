
import { useEffect, useState } from "react";
import AuthPage from "./AuthPage.jsx";
import PostModal from "./PostModal.jsx";
import "./App.css";

const samplePosts = [
  {
    id: 1,
    name: "Elena Rodriguez",
    username: "@elenar",
    avatar: "ER",
    color: "#8b5cf6",
    time: "2h",
    text: "Sometimes the best thing you can do is take a step back, breathe, and appreciate how far you've come. Keep going! ✨",
    likes: 245,
    comments: 32,
    reposts: 18,
  },
  {
    id: 2,
    name: "Alex Morgan",
    username: "@alexmorgan",
    avatar: "AM",
    color: "#0d9488",
    time: "4h",
    text: "Building something new, learning every day and enjoying the journey. What's everyone working on this week? 💻",
    likes: 128,
    comments: 16,
    reposts: 9,
  },
  {
    id: 3,
    name: "Tech Daily",
    username: "@techdaily",
    avatar: "TD",
    color: "#2563eb",
    time: "5h",
    text: "Technology keeps changing the way we connect, create and share ideas. The future is exciting! 🚀",
    likes: 512,
    comments: 48,
    reposts: 76,
  },
];

const suggestions = [
  { name: "James David", username: "@jamesdev", avatar: "JD", color: "#ea580c" },
  { name: "Sarah Miller", username: "@sarahm", avatar: "SM", color: "#db2777" },
  { name: "Tech Kenya", username: "@techkenya", avatar: "TK", color: "#0891b2" },
];

const navigation = [
  { icon: "⌂", label: "Home" },
  { icon: "⌕", label: "Explore" },
  { icon: "♧", label: "Notifications" },
  { icon: "✉", label: "Messages" },
  { icon: "▤", label: "Bookmarks" },
  { icon: "♙", label: "Profile" },
  { icon: "•••", label: "More" },
];

function App() {
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem("fakeTwitterPosts");
      return saved ? JSON.parse(saved) : samplePosts;
    } catch {
      return samplePosts;
    }
  });

  const [tweet, setTweet] = useState("");
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("fakeTwitterTheme") === "dark"
  );
  const [activeTab, setActiveTab] = useState("For you");
  const [activeNav, setActiveNav] = useState("Home");
  const [likedPosts, setLikedPosts] = useState([]);
  const [repostedPosts, setRepostedPosts] = useState([]);
  const [followed, setFollowed] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("home");
  const [session, setSession] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);

  const currentUser = session ?? {
    name: "Wonderful Nethonzhe",
    username: "@wonderdembe",
    avatar: "WN",
  };

  useEffect(() => {
    localStorage.setItem("fakeTwitterPosts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(
      "fakeTwitterTheme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const publishTweet = () => {
    if (!tweet.trim()) return;

    const newPost = {
      id: Date.now(),
      name: currentUser.name,
      username: currentUser.username,
      avatar: currentUser.avatar,
      color: "#7856a5",
      time: "now",
      text: tweet.trim(),
      likes: 0,
      comments: 0,
      reposts: 0,
    };

    setPosts((previous) => [newPost, ...previous]);
    setTweet("");
  };

  const publishModalPost = (content) => {
    if (!content.trim()) return;

    const newPost = {
      id: Date.now(),
      name: currentUser.name,
      username: currentUser.username,
      avatar: currentUser.avatar,
      color: "#7856a5",
      time: "now",
      text: content,
      likes: 0,
      comments: 0,
      reposts: 0,
    };

    setPosts((previous) => [newPost, ...previous]);
  };

  const toggleLike = (id) => {
    setLikedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleRepost = (id) => {
    setRepostedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addComment = (id) => {
    const comment = window.prompt("Write your comment:");
    if (!comment || !comment.trim()) return;

    setPosts((previous) =>
      previous.map((post) =>
        post.id === id
          ? { ...post, comments: post.comments + 1 }
          : post
      )
    );
  };

  const toggleFollow = (username) => {
    setFollowed((previous) =>
      previous.includes(username)
        ? previous.filter((item) => item !== username)
        : [...previous, username]
    );
  };

  const visiblePosts = posts.filter((post) =>
    `${post.name} ${post.username} ${post.text}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAuth = () => setView("auth");

  const signOut = () => setSession(null);

  if (view === "auth") {
    return (
      <AuthPage
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((previous) => !previous)}
        onBack={() => setView("home")}
        onSuccess={(nextSession) => {
          setSession(nextSession);
          setView("home");
        }}
      />
    );
  }

  return (
    <div className={`app-container ${darkMode ? "dark-mode" : ""}`}>

      {/* LEFT SIDEBAR */}
      <aside className="left-sidebar">
        <div className="logo">𝕏</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activeNav === item.label ? "active" : ""
              }`}
              onClick={() => setActiveNav(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}

          <button
            className="nav-item theme-toggle"
            onClick={() => setDarkMode((previous) => !previous)}
          >
            <span className="nav-icon">
              {darkMode ? "☀" : "☾"}
            </span>
            <span className="nav-label">
              {darkMode ? "Light mode" : "Dark mode"}
            </span>
          </button>
        </nav>

        <button
          className="post-button"
          onClick={() => setShowPostModal(true)}
        >
          <span className="post-full">Post</span>
          <span className="post-short">+</span>
        </button>

        <button
          type="button"
          className="auth-entry"
          onClick={session ? signOut : openAuth}
          title={session ? "Sign out of demo session" : "Sign in"}
        >
          <span className="auth-entry-label">
            {session ? "Sign out" : "Sign in"}
          </span>
          <span className="auth-entry-short">
            {session ? "Out" : "In"}
          </span>
        </button>

        <div className="profile-card">
          <div className="avatar my-avatar">{currentUser.avatar}</div>
          <div className="profile-info">
            <strong>{currentUser.name}</strong>
            <span>{currentUser.username}</span>
            {session && (
              <span className="demo-session-label">Demo session</span>
            )}
          </div>
          <span className="profile-more">•••</span>
        </div>
      </aside>

      {/* MAIN TIMELINE */}
      <main className="feed">
        <header className="mobile-header">
          <div className="avatar my-avatar">{currentUser.avatar}</div>
          <strong className="mobile-logo">𝕏</strong>

          <div className="mobile-header-actions">
            <button
              type="button"
              className="mobile-auth"
              onClick={session ? signOut : openAuth}
            >
              {session ? "Sign out" : "Sign in"}
            </button>

            <button
              className="mobile-theme"
              onClick={() => setDarkMode((previous) => !previous)}
            >
              {darkMode ? "☀" : "☾"}
            </button>
          </div>
        </header>

        <div className="feed-header">
          <h2>Home</h2>

          <div className="feed-tabs">
            {["For you", "Following"].map((tab) => (
              <button
                key={tab}
                className={`tab ${
                  activeTab === tab ? "active-tab" : ""
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* TWEET COMPOSER */}
        <section className="tweet-composer">
          <div className="avatar my-avatar">{currentUser.avatar}</div>

          <div className="composer-content">
            <textarea
              id="tweet-input"
              value={tweet}
              onChange={(event) => setTweet(event.target.value)}
              placeholder="What is happening?!"
              maxLength={280}
            />

            <div className="composer-bottom">
              <div className="composer-tools">
                <span title="Media">▧</span>
                <span title="GIF">GIF</span>
                <span title="Emoji">☺</span>
                <span title="Location">⌖</span>
              </div>

              <div className="publish-controls">
                <span className="character-count">
                  {tweet.length}/280
                </span>

                <button
                  className="tweet-button"
                  onClick={publishTweet}
                  disabled={!tweet.trim()}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="feed-divider" />

        {/* TIMELINE POSTS */}
        <section className="timeline">
          {visiblePosts.length === 0 ? (
            <div className="empty-feed">
              <h3>No posts found</h3>
              <p>Try another search term.</p>
            </div>
          ) : (
            visiblePosts.map((post) => (
              <article className="tweet" key={post.id}>
                <div
                  className="avatar tweet-avatar"
                  style={{ background: post.color }}
                >
                  {post.avatar}
                </div>

                <div className="tweet-content">
                  <div className="tweet-header">
                    <strong>{post.name}</strong>
                    <span className="verified">✓</span>
                    <span className="username">{post.username}</span>
                    <span className="tweet-time">· {post.time}</span>
                    <button className="more-button">•••</button>
                  </div>

                  <p className="tweet-text">{post.text}</p>

                  <div className="tweet-actions">
                    <button
                      className="action"
                      onClick={() => addComment(post.id)}
                      title="Comment"
                    >
                      <span>♡</span>
                      {post.comments}
                    </button>

                    <button
                      className={`action ${
                        repostedPosts.includes(post.id) ? "reposted" : ""
                      }`}
                      onClick={() => toggleRepost(post.id)}
                      title="Repost"
                    >
                      <span>♻</span>
                      {post.reposts +
                        (repostedPosts.includes(post.id) ? 1 : 0)}
                    </button>

                    <button
                      className={`action ${
                        likedPosts.includes(post.id) ? "liked" : ""
                      }`}
                      onClick={() => toggleLike(post.id)}
                      title="Like"
                    >
                      <span>
                        {likedPosts.includes(post.id) ? "♥" : "♡"}
                      </span>
                      {post.likes +
                        (likedPosts.includes(post.id) ? 1 : 0)}
                    </button>

                    <button className="action" title="Share">
                      <span>↗</span>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        <footer className="mobile-footer">
          <span>⌂</span>
          <span>⌕</span>
          <span>♧</span>
          <span>✉</span>
          <span>♙</span>
        </footer>
      </main>

      {/* CREATE POST MODAL */}
      {showPostModal && (
        <PostModal
          user={currentUser}
          onClose={() => setShowPostModal(false)}
          onPublish={publishModalPost}
        />
      )}

      {/* RIGHT SIDEBAR */}
      <aside className="right-sidebar">
        <div className="search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search posts"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <section className="side-card premium-card">
          <h2>Subscribe to Premium</h2>
          <p>
            Get access to exclusive features and a better experience.
          </p>
          <button className="subscribe-button">Subscribe</button>
        </section>

        <section className="side-card trends-card">
          <h2>What's happening</h2>

          <div className="trend">
            <span>Technology · Trending</span>
            <strong>#WebDevelopment</strong>
            <span>12.5K posts</span>
          </div>

          <div className="trend">
            <span>Trending in South Africa</span>
            <strong>#SouthAfrica</strong>
            <span>8,420 posts</span>
          </div>

          <div className="trend">
            <span>Technology · Trending</span>
            <strong>Artificial Intelligence</strong>
            <span>25.8K posts</span>
          </div>

          <div className="trend">
            <span>Trending</span>
            <strong>#MondayMotivation</strong>
            <span>4,210 posts</span>
          </div>

          <a className="show-more" href="#trends">
            Show more
          </a>
        </section>

        <section className="side-card follow-card">
          <h2>Who to follow</h2>

          {suggestions.map((person) => (
            <div className="follow-person" key={person.username}>
              <div
                className="avatar"
                style={{ background: person.color }}
              >
                {person.avatar}
              </div>

              <div className="follow-info">
                <strong>{person.name}</strong>
                <span>{person.username}</span>
              </div>

              <button
                className="follow-button"
                onClick={() => toggleFollow(person.username)}
              >
                {followed.includes(person.username)
                  ? "Following"
                  : "Follow"}
              </button>
            </div>
          ))}
        </section>

        <div className="side-footer">
          Terms of Service · Privacy Policy · Cookie Policy
          <br />
          Accessibility · About · © 2026 FakeTwitter HQ
        </div>
      </aside>
    </div>
  );
}

export default App;
