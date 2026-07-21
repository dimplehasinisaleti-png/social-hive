// Pure vote-transition logic shared by posts and comments, so upvote/downvote
// behaves consistently: clicking the active direction again clears your vote,
// clicking the opposite direction swaps it.
export function getNextVoteState(currentVote, direction) {
  let nextVote = direction
  let upDelta = 0
  let downDelta = 0

  if (currentVote === direction) {
    // toggling off
    nextVote = null
    if (direction === 'up') upDelta = -1
    else downDelta = -1
  } else if (currentVote === null || currentVote === undefined) {
    // fresh vote
    if (direction === 'up') upDelta = 1
    else downDelta = 1
  } else {
    // switching from the opposite vote
    if (direction === 'up') {
      upDelta = 1
      downDelta = -1
    } else {
      upDelta = -1
      downDelta = 1
    }
  }

  return { nextVote, upDelta, downDelta }
}

// Small hook wrapper kept for API symmetry with the rest of the hooks/ folder
// and for any component that wants the transition fn without importing the
// context directly.
export function useVotes() {
  return { getNextVoteState }
}
