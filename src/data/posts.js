// Dummy post data. Replace with API calls later
// (e.g. GET /api/posts, POST /api/posts, PATCH /api/posts/:id/vote).

export const posts = [
  {
    id: 'p-1',
    communityId: 'c-webdev',
    authorId: 'u-1',
    title: 'Finally moved our app from Redux to Context + hooks. No regrets.',
    content:
      "Spent the weekend ripping out about 2,000 lines of Redux boilerplate. The bundle shrank by 14kb and honestly the mental model is so much easier for new contributors. Curious if anyone's hit scaling issues doing this on a bigger app though.",
    image: null,
    tags: ['react', 'state-management'],
    createdAt: '2026-07-09T14:20:00.000Z',
    upvotes: 342,
    downvotes: 18,
    commentCount: 4,
  },
  {
    id: 'p-2',
    communityId: 'c-uiux',
    authorId: 'u-2',
    title: 'A little type pairing experiment: Fraunces + Inter',
    content:
      'Been playing with a serif display paired against a clean grotesque body for a community app redesign. Something about the warmth of the serif against a neutral UI face just feels right for anything with a "feed" of human voices in it.',
    image: 'https://picsum.photos/seed/typepairing/900/560',
    tags: ['typography', 'design-systems'],
    createdAt: '2026-07-09T09:05:00.000Z',
    upvotes: 891,
    downvotes: 12,
    commentCount: 3,
  },
  {
    id: 'p-3',
    communityId: 'c-campus',
    authorId: 'u-4',
    title: 'Media & Marketing Club is recruiting — deadline Friday!',
    content:
      "If you like design, copywriting, or event photography, we want you. No experience needed, just bring curiosity. Drop your portfolio (or just a few doodles) in the form linked in the community sidebar.",
    image: 'https://picsum.photos/seed/mmcrecruit/900/500',
    tags: ['recruitment', 'clubs'],
    createdAt: '2026-07-08T18:40:00.000Z',
    upvotes: 210,
    downvotes: 3,
    commentCount: 2,
  },
  {
    id: 'p-4',
    communityId: 'c-photography',
    authorId: 'u-6',
    title: 'Golden hour on the east steps, shot on a 50mm',
    content:
      'Nothing fancy, just waited around for twenty minutes for the light to hit right. Sometimes the best gear is patience.',
    image: 'https://picsum.photos/seed/goldenhour/900/650',
    tags: ['photography', 'goldenhour'],
    createdAt: '2026-07-08T07:12:00.000Z',
    upvotes: 1204,
    downvotes: 21,
    commentCount: 3,
  },
  {
    id: 'p-5',
    communityId: 'c-electronics',
    authorId: 'u-5',
    title: 'LDR-based streetlight circuit finally works — after 3 blown resistors',
    content:
      "Turns out I had the LDR and fixed resistor swapped in the voltage divider the entire time. Sharing the final schematic in case another CSEjunior loses a weekend to this like I did.",
    image: 'https://picsum.photos/seed/ldrcircuit/900/560',
    tags: ['electronics', 'CSE', 'circuits'],
    createdAt: '2026-07-07T21:55:00.000Z',
    upvotes: 156,
    downvotes: 4,
    commentCount: 2,
  },
  {
    id: 'p-6',
    communityId: 'c-webdev',
    authorId: 'u-3',
    title: 'MongoDB aggregation pipelines finally clicked for me',
    content:
      "Was avoiding $lookup and $group like the plague for months, doing joins in application code instead. Sat down and actually wrote out five pipelines by hand today and it's genuinely satisfying once it clicks.",
    image: null,
    tags: ['mongodb', 'backend'],
    createdAt: '2026-07-07T11:30:00.000Z',
    upvotes: 489,
    downvotes: 9,
    commentCount: 1,
  },
  {
    id: 'p-7',
    communityId: 'c-uiux',
    authorId: 'u-2',
    title: 'Stop centering everything. A layout rant.',
    content:
      "Not every hero section needs a centered headline, centered subtext, and a centered button. Try an asymmetric grid sometime. Your eye will thank you. Rant over, back to Figma.",
    image: null,
    tags: ['layout', 'opinion'],
    createdAt: '2026-07-06T16:00:00.000Z',
    upvotes: 673,
    downvotes: 41,
    commentCount: 2,
  },
  {
    id: 'p-8',
    communityId: 'c-campus',
    authorId: 'u-4',
    title: 'Semester exam timetable leaked early — mods please pin',
    content:
      'Saw this floating around the department group. Not officially confirmed yet but it matches last year\'s pattern almost exactly. Screenshot in comments.',
    image: null,
    tags: ['exams', 'campus'],
    createdAt: '2026-07-06T08:15:00.000Z',
    upvotes: 302,
    downvotes: 15,
    commentCount: 1,
  },
  {
    id: 'p-9',
    communityId: 'c-photography',
    authorId: 'u-6',
    title: 'Rain-soaked street scene, handheld at 1/15s',
    content:
      "Probably should've used a tripod. Kept about half the shots from this roll anyway, the motion blur added something I didn't expect.",
    image: 'https://picsum.photos/seed/rainstreet/900/600',
    tags: ['photography', 'streetphoto'],
    createdAt: '2026-07-05T19:45:00.000Z',
    upvotes: 745,
    downvotes: 10,
    commentCount: 0,
  },
  {
    id: 'p-10',
    communityId: 'c-webdev',
    authorId: 'u-1',
    title: 'Vite vs CRA in 2026: just use Vite',
    content:
      "This shouldn't need saying anymore but I still see new bootcamp grads starting projects with create-react-app. Cold start alone is worth the switch, let alone the dev server speed.",
    image: null,
    tags: ['vite', 'tooling'],
    createdAt: '2026-07-05T13:10:00.000Z',
    upvotes: 1032,
    downvotes: 55,
    commentCount: 0,
  },
]

export function getPostsByCommunity(communityId) {
  return posts.filter((p) => p.communityId === communityId)
}

export function findPost(id) {
  return posts.find((p) => p.id === id)
}
