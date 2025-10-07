import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import Header from '@/components/Header';
import SearchForm, { SearchFilters } from '@/components/SearchForm';
import TourCard from '@/components/TourCard';
import { tours, destinations, categories, Tour } from '@/data/tours';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { useTitle } from '@/hooks/useTitle';
export default function Tours() {
  useTitle('Tours - TravelVN');
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredTours, setFilteredTours] = useState<Tour[]>(tours);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [selectedDestination, setSelectedDestination] = useState(
    searchParams.get('destination') || 'Tất cả điểm đến'
  );
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [priceRange, setPriceRange] = useState([0, 25000000]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('popular');
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');

  const durations = ['2-3 ngày', '4-5 ngày', '6-7 ngày', '8+ ngày'];

  // Apply filters
  useEffect(() => {
    let filtered = [...tours];

    // Filter by destination
    if (selectedDestination && selectedDestination !== 'Tất cả điểm đến') {
      filtered = filtered.filter(tour => 
        tour.destination.toLowerCase().includes(selectedDestination.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory && selectedCategory !== 'Tất cả') {
      filtered = filtered.filter(tour => tour.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(tour => 
      tour.price >= priceRange[0] && tour.price <= priceRange[1]
    );

    // Filter by duration
    if (selectedDurations.length > 0) {
      filtered = filtered.filter(tour => {
        const tourDays = parseInt(tour.duration.split(' ')[0]);
        return selectedDurations.some(duration => {
          if (duration === '2-3 ngày') return tourDays >= 2 && tourDays <= 3;
          if (duration === '4-5 ngày') return tourDays >= 4 && tourDays <= 5;
          if (duration === '6-7 ngày') return tourDays >= 6 && tourDays <= 7;
          if (duration === '8+ ngày') return tourDays >= 8;
          return false;
        });
      });
    }

    // Filter by keyword
    if (keyword) {
      filtered = filtered.filter(tour =>
        tour.title.toLowerCase().includes(keyword.toLowerCase()) ||
        tour.destination.toLowerCase().includes(keyword.toLowerCase()) ||
        tour.highlights.some(highlight => 
          highlight.toLowerCase().includes(keyword.toLowerCase())
        )
      );
    }

    // Sort tours
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        filtered.sort((a, b) => {
          const aDays = parseInt(a.duration.split(' ')[0]);
          const bDays = parseInt(b.duration.split(' ')[0]);
          return aDays - bDays;
        });
        break;
      default:
        // Popular (by rating and review count)
        filtered.sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount));
    }

    setFilteredTours(filtered);
  }, [selectedDestination, selectedCategory, priceRange, selectedDurations, sortBy, keyword]);

  const handleSearch = (filters: SearchFilters) => {
    const newSearchParams = new URLSearchParams();
    
    if (filters.destination && filters.destination !== 'Tất cả điểm đến') {
      newSearchParams.set('destination', filters.destination);
      setSelectedDestination(filters.destination);
    }
    
    if (filters.keyword) {
      newSearchParams.set('keyword', filters.keyword);
      setKeyword(filters.keyword);
    }
    
    setSearchParams(newSearchParams);
  };

  const handleDurationChange = (duration: string, checked: boolean) => {
    if (checked) {
      setSelectedDurations([...selectedDurations, duration]);
    } else {
      setSelectedDurations(selectedDurations.filter(d => d !== duration));
    }
  };

  const clearFilters = () => {
    setSelectedDestination('Tất cả điểm đến');
    setSelectedCategory('Tất cả');
    setPriceRange([0, 25000000]);
    setSelectedDurations([]);
    setKeyword('');
    setSearchParams(new URLSearchParams());
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Search Section */}
      <section className="bg-white py-8 shadow-sm">
        <div className="container mx-auto px-4">
          <SearchForm onSearch={handleSearch} />
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Bộ lọc
              </Button>
            </div>

            <Card className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold flex items-center">
                    <Filter className="h-5 w-5 mr-2" />
                    Bộ lọc
                  </h3>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" />
                    Xóa
                  </Button>
                </div>

                <div className="space-y-6">
                  {/* Destination Filter */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Điểm đến</label>
                    <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {destinations.map((dest) => (
                          <SelectItem key={dest} value={dest}>
                            {dest}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Category Filter */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Loại tour</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Khoảng giá: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={25000000}
                      min={0}
                      step={500000}
                      className="mt-2"
                    />
                  </div>

                  {/* Duration Filter */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Thời gian</label>
                    <div className="space-y-2">
                      {durations.map((duration) => (
                        <div key={duration} className="flex items-center space-x-2">
                          <Checkbox
                            id={duration}
                            checked={selectedDurations.includes(duration)}
                            onCheckedChange={(checked) => 
                              handleDurationChange(duration, checked as boolean)
                            }
                          />
                          <label htmlFor={duration} className="text-sm">
                            {duration}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tours List */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Kết quả tìm kiếm
                </h2>
                <p className="text-gray-600">
                  Tìm thấy {filteredTours.length} tour phù hợp
                </p>
              </div>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Phổ biến nhất</SelectItem>
                  <SelectItem value="price-low">Giá thấp đến cao</SelectItem>
                  <SelectItem value="price-high">Giá cao đến thấp</SelectItem>
                  <SelectItem value="rating">Đánh giá cao nhất</SelectItem>
                  <SelectItem value="duration">Thời gian ngắn nhất</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tours Grid */}
            {filteredTours.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Filter className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Không tìm thấy tour phù hợp
                </h3>
                <p className="text-gray-500 mb-4">
                  Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                </p>
                <Button onClick={clearFilters}>
                  Xóa tất cả bộ lọc
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}