import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Feed from './pages/Feed.jsx'
import CreatePost from './pages/CreatePost.jsx'
import PostDetail from './pages/PostDetail.jsx'
import Communities from './pages/Communities.jsx'
import CommunityPage from './pages/CommunityPage.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Feed />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/c/:slug" element={<CommunityPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
