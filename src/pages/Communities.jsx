import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import CommunityCard from '../components/CommunityCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Tag from '../components/Tag.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Communities() {
  const { communities } = useApp()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setQuery(q)
  }, [searchParams])

  const categories = useMemo(
    () => ['All', ...new Set(communities.map((c) => c.category))],
    [communities]
  )

  const filtered = useMemo(() => {
    return communities.filter((c) => {
      const matchesQuery =
        !query.trim() ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.slug.toLowerCase().includes(query.toLowerCase()) ||
        c.description.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'All' || c.category === category
      return matchesQuery && matchesCategory
    })
  }, [communities, query, category])

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink-900 dark:text-paper mb-1">
        Communities
      </h1>
      <p className="text-ink-500 text-sm mb-5">Find your people. Join as many as you'd like.</p>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search by name or topic…"
        className="mb-4 max-w-md"
      />

      <div className="flex flex-wrap gap-1.5 mb-6">
        {categories.map((cat) => (
          <Tag key={cat} active={category === cat} onClick={() => setCategory(cat)}>
            {cat}
          </Tag>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No communities match"
          description="Try a different search term or category."
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map((c, i) => (
            <CommunityCard key={c.id} community={c} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }} />
          ))}
        </div>
      )}
    </div>
  )
}
