import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/common/SearchBar';
import AgentCard from '../components/agents/AgentCard';
import { mockAgents, categories, searchAgents } from '../data/mockAgents';
import { Filter, Grid, List } from 'lucide-react';

const BrowseAllPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredAgents, setFilteredAgents] = useState(mockAgents);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    filterAndSortAgents();
  }, [selectedCategory, sortBy, searchQuery]);

  const filterAndSortAgents = () => {
    let agents = [...mockAgents];

    // Filter by search query
    if (searchQuery) {
      agents = searchAgents(searchQuery);
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      agents = agents.filter(agent => 
        agent.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Sort agents
    switch (sortBy) {
      case 'popular':
        agents.sort((a, b) => b.usageCount - a.usageCount);
        break;
      case 'rating':
        agents.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        agents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        break;
    }

    setFilteredAgents(agents);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      {/* Page Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4 gradient-text">Browse All Agents</h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-300">Discover the perfect AI assistant for your needs</p>
      </div>

      {/* Search and Filters */}
      <div className="glass rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="space-y-4">
          {/* Search Bar */}
          <SearchBar 
            onSearch={handleSearch}
            placeholder="Search by name, capability, or tag..."
          />

          {/* Filters Row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            {/* Category Filter */}
            <div className="flex items-center space-x-2 flex-1 sm:flex-none">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="bg-surface border border-white/10 rounded-lg px-3 py-2 sm:px-4 focus:outline-none focus:border-primary flex-1 sm:flex-none text-sm sm:text-base"
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category.toLowerCase()}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface border border-white/10 rounded-lg px-3 py-2 sm:px-4 focus:outline-none focus:border-primary text-sm sm:text-base"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 sm:ml-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-primary text-white' 
                    : 'bg-surface hover:bg-surface/80 text-gray-400'
                }`}
              >
                <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-primary text-white' 
                    : 'bg-surface hover:bg-surface/80 text-gray-400'
                }`}
              >
                <List className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-400">
          Showing <span className="font-semibold text-gray-200">{filteredAgents.length}</span> agents
          {searchQuery && (
            <span> for "<span className="text-primary">{searchQuery}</span>"</span>
          )}
        </p>
      </div>

      {/* Agents Grid/List */}
      {filteredAgents.length > 0 ? (
        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'
            : 'space-y-3 sm:space-y-4'
        }>
          {filteredAgents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              variant={viewMode === 'grid' ? 'grid' : 'grid'}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 sm:py-16">
          <p className="text-gray-400 text-base sm:text-lg mb-4">No agents found matching your criteria</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              handleSearch('');
            }}
            className="text-primary hover:text-primary/80 transition-colors text-sm sm:text-base"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default BrowseAllPage;