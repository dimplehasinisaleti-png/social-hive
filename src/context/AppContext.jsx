import { createContext, useContext, useMemo, useState, useCallback } from 'react'
import { posts as initialPosts } from '../data/posts.js'
import { communities as initialCommunities } from '../data/communities.js'
import { comments as initialComments } from '../data/comments.js'
import { currentUser } from '../data/users.js'
import { getNextVoteState } from '../hooks/useVotes.js'

const AppContext = createContext(null)

let nextPostId = 1000
let nextCommentId = 1000

export function AppProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts)
  const [communities, setCommunities] = useState(initialCommunities)
  const [comments, setComments] = useState(initialComments)
  // vote map: { [`post:p-1`]: 'up' | 'down', [`comment:cm-1`]: 'up' }
  const [voteMap, setVoteMap] = useState({})

  const votePost = useCallback((postId, direction) => {
    const key = `post:${postId}`
    setVoteMap((prevMap) => {
      const { nextVote, upDelta, downDelta } = getNextVoteState(prevMap[key] ?? null, direction)
      setPosts((prevPosts) =>
        prevPosts.map((p) =>
          p.id === postId
            ? { ...p, upvotes: p.upvotes + upDelta, downvotes: p.downvotes + downDelta }
            : p
        )
      )
      return { ...prevMap, [key]: nextVote }
    })
  }, [])

  const voteComment = useCallback((commentId, direction) => {
    const key = `comment:${commentId}`
    setVoteMap((prevMap) => {
      const { nextVote, upDelta, downDelta } = getNextVoteState(prevMap[key] ?? null, direction)
      setComments((prevComments) =>
        prevComments.map((c) =>
          c.id === commentId
            ? { ...c, upvotes: c.upvotes + upDelta, downvotes: c.downvotes + downDelta }
            : c
        )
      )
      return { ...prevMap, [key]: nextVote }
    })
  }, [])

  const addPost = useCallback((post) => {
    nextPostId += 1
    const newPost = {
      id: `p-${nextPostId}`,
      authorId: currentUser.id,
      createdAt: new Date().toISOString(),
      upvotes: 1,
      downvotes: 0,
      commentCount: 0,
      image: null,
      tags: [],
      ...post,
    }
    setPosts((prev) => [newPost, ...prev])
    return newPost
  }, [])

  const addComment = useCallback((postId, content, parentId = null) => {
    nextCommentId += 1
    const newComment = {
      id: `cm-${nextCommentId}`,
      postId,
      parentId,
      authorId: currentUser.id,
      content,
      createdAt: new Date().toISOString(),
      upvotes: 1,
      downvotes: 0,
    }
    setComments((prev) => [...prev, newComment])
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, commentCount: p.commentCount + 1 } : p))
    )
    return newComment
  }, [])

  const toggleJoin = useCallback((communityId) => {
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === communityId
          ? { ...c, joined: !c.joined, members: c.members + (c.joined ? -1 : 1) }
          : c
      )
    )
  }, [])

  const value = useMemo(
    () => ({
      posts,
      communities,
      comments,
      voteMap,
      currentUser,
      votePost,
      voteComment,
      addPost,
      addComment,
      toggleJoin,
    }),
    [posts, communities, comments, voteMap, votePost, voteComment, addPost, addComment, toggleJoin]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within an AppProvider')
  return ctx
}
