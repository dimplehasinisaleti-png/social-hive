// Dummy user data. Replace with API calls to your MERN backend later
// (e.g. GET /api/users/:id, GET /api/users/me).

export const currentUser = {
  id: 'u-you',
  username: 'hasini.codes',
  displayName: 'Hasini',
  avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Hasini&backgroundColor=5B4CF5',
  bio: 'CSEstudent • building things at the intersection of circuits and interfaces. Media & Marketing lead.',
  joinedAt: '2024-08-12T00:00:00.000Z',
  karma: 4218,
  location: 'Chennai, India',
  communities: ['c-webdev', 'c-uiux', 'c-campus', 'c-photography'],
}

export const users = [
  {
    id: 'u-1',
    username: 'rev.arjun',
    displayName: 'Arjun Rao',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Arjun&backgroundColor=FF5A36',
    bio: 'Frontend engineer. Semicolon enthusiast.',
    karma: 12904,
  },
  {
    id: 'u-2',
    username: 'meera.designs',
    displayName: 'Meera Krishnan',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Meera&backgroundColor=4C6EF5',
    bio: 'Product designer, type nerd, plant parent.',
    karma: 8341,
  },
  {
    id: 'u-3',
    username: 'kabir.builds',
    displayName: 'Kabir Singh',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Kabir&backgroundColor=2F9E6E',
    bio: 'Full-stack dev. MERN by day, game jams by night.',
    karma: 5502,
  },
  {
    id: 'u-4',
    username: 'ananya.writes',
    displayName: 'Ananya Iyer',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Ananya&backgroundColor=FFB020',
    bio: 'Campus journalist. Coffee-powered.',
    karma: 3110,
  },
  {
    id: 'u-5',
    username: 'devraj.CSE',
    displayName: 'Devraj Menon',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Devraj&backgroundColor=8B1A1A',
    bio: 'Power electronics. Occasionally debugs circuits with a multimeter and hope.',
    karma: 2287,
  },
  {
    id: 'u-6',
    username: 'zoya.captures',
    displayName: 'Zoya Sheikh',
    avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Zoya&backgroundColor=5B4CF5',
    bio: 'Street photography, mostly at golden hour.',
    karma: 6720,
  },
]

export function findUser(id) {
  if (id === currentUser.id) return currentUser
  return users.find((u) => u.id === id)
}
