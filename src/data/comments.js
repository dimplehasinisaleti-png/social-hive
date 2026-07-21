// Dummy comment data. Replace with API calls later
// (e.g. GET /api/posts/:id/comments, POST /api/posts/:id/comments).
// parentId === null means it's a top-level comment on the post.

export const comments = [
  // Post p-1
  {
    id: 'cm-1',
    postId: 'p-1',
    parentId: null,
    authorId: 'u-2',
    content: "We did this exact migration last year. Biggest win was onboarding time for new devs, honestly.",
    createdAt: '2026-07-09T14:45:00.000Z',
    upvotes: 44,
    downvotes: 1,
  },
  {
    id: 'cm-2',
    postId: 'p-1',
    parentId: 'cm-1',
    authorId: 'u-1',
    content: 'Good to hear — did you run into re-render issues with context on the bigger pages?',
    createdAt: '2026-07-09T15:02:00.000Z',
    upvotes: 12,
    downvotes: 0,
  },
  {
    id: 'cm-3',
    postId: 'p-1',
    parentId: 'cm-2',
    authorId: 'u-2',
    content: 'Some, split into smaller contexts and it mostly went away. useMemo for the rest.',
    createdAt: '2026-07-09T15:20:00.000Z',
    upvotes: 8,
    downvotes: 0,
  },
  {
    id: 'cm-4',
    postId: 'p-1',
    parentId: null,
    authorId: 'u-3',
    content: "Redux Toolkit removes most of the boilerplate complaint though, worth a look before fully abandoning it.",
    createdAt: '2026-07-09T16:00:00.000Z',
    upvotes: 27,
    downvotes: 6,
  },

  // Post p-2
  {
    id: 'cm-5',
    postId: 'p-2',
    parentId: null,
    authorId: 'u-6',
    content: 'The warmth point really lands. Serif display fonts feel so much more human in a feed context.',
    createdAt: '2026-07-09T09:40:00.000Z',
    upvotes: 51,
    downvotes: 0,
  },
  {
    id: 'cm-6',
    postId: 'p-2',
    parentId: 'cm-5',
    authorId: 'u-2',
    content: 'Exactly the instinct — trying to avoid it feeling clinical.',
    createdAt: '2026-07-09T10:00:00.000Z',
    upvotes: 19,
    downvotes: 0,
  },
  {
    id: 'cm-7',
    postId: 'p-2',
    parentId: null,
    authorId: 'u-4',
    content: 'What weight are you using for body copy at small sizes? Curious about legibility at 13px.',
    createdAt: '2026-07-09T11:15:00.000Z',
    upvotes: 6,
    downvotes: 0,
  },

  // Post p-3
  {
    id: 'cm-8',
    postId: 'p-3',
    parentId: null,
    authorId: 'u-6',
    content: 'Applied last year, best decision of my first semester honestly.',
    createdAt: '2026-07-08T19:10:00.000Z',
    upvotes: 33,
    downvotes: 0,
  },
  {
    id: 'cm-9',
    postId: 'p-3',
    parentId: 'cm-8',
    authorId: 'u-4',
    content: 'Same! The event photography team taught me more than any course did.',
    createdAt: '2026-07-08T19:30:00.000Z',
    upvotes: 14,
    downvotes: 0,
  },

  // Post p-4
  {
    id: 'cm-10',
    postId: 'p-4',
    parentId: null,
    authorId: 'u-2',
    content: 'The light on the steps is doing so much work here. Great composition.',
    createdAt: '2026-07-08T08:00:00.000Z',
    upvotes: 88,
    downvotes: 0,
  },
  {
    id: 'cm-11',
    postId: 'p-4',
    parentId: null,
    authorId: 'u-1',
    content: 'What aperture? Background falloff is really soft.',
    createdAt: '2026-07-08T08:20:00.000Z',
    upvotes: 22,
    downvotes: 0,
  },
  {
    id: 'cm-12',
    postId: 'p-4',
    parentId: 'cm-11',
    authorId: 'u-6',
    content: 'f/1.8, wide open. Probably should stop down next time for a bit more of her in focus.',
    createdAt: '2026-07-08T08:35:00.000Z',
    upvotes: 17,
    downvotes: 0,
  },

  // Post p-5
  {
    id: 'cm-13',
    postId: 'p-5',
    parentId: null,
    authorId: 'u-3',
    content: 'This is going straight into my lab notebook, thank you for the write-up.',
    createdAt: '2026-07-07T22:10:00.000Z',
    upvotes: 29,
    downvotes: 0,
  },
  {
    id: 'cm-14',
    postId: 'p-5',
    parentId: null,
    authorId: 'u-1',
    content: 'Voltage divider swaps are a rite of passage honestly.',
    createdAt: '2026-07-07T22:40:00.000Z',
    upvotes: 15,
    downvotes: 1,
  },

  // Post p-6
  {
    id: 'cm-15',
    postId: 'p-6',
    parentId: null,
    authorId: 'u-1',
    content: '$lookup with a nested $unwind took me way too long to get comfortable with too.',
    createdAt: '2026-07-07T12:00:00.000Z',
    upvotes: 18,
    downvotes: 0,
  },

  // Post p-7
  {
    id: 'cm-16',
    postId: 'p-7',
    parentId: null,
    authorId: 'u-6',
    content: 'Preach. Asymmetry with a strong grid underneath is so underused.',
    createdAt: '2026-07-06T16:30:00.000Z',
    upvotes: 41,
    downvotes: 2,
  },
  {
    id: 'cm-17',
    postId: 'p-7',
    parentId: 'cm-16',
    authorId: 'u-2',
    content: 'The grid part is key — asymmetric without structure just looks broken.',
    createdAt: '2026-07-06T16:50:00.000Z',
    upvotes: 20,
    downvotes: 0,
  },

  // Post p-8
  {
    id: 'cm-18',
    postId: 'p-8',
    parentId: null,
    authorId: 'u-5',
    content: 'Mods, please confirm before we all start panic-studying the wrong subjects.',
    createdAt: '2026-07-06T08:40:00.000Z',
    upvotes: 25,
    downvotes: 0,
  },
]

export function getCommentsByPost(postId) {
  return comments.filter((c) => c.postId === postId)
}
