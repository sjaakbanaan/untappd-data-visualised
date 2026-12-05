import { checkFullDateRange } from './checkFullDateRange';
import { filterDuplicateBeers } from './filterDuplicateBeers';
import { getDefaultEndDate } from './getDefaulEndDate';
import {
  calculateAverageRatingScore,
  getBarChartTopBottomData,
} from './getBarChartTopBottomData';
import { getDateRangeDayCount } from './getDateRangeDayCount';
import { getVsTheWorld } from './getVsTheWorld';
import { statsCountTotal } from './statsCountTotal';
import { statsCountUnique } from './statsCountUnique';
import { statsCountUniqueFriends } from './statsCountUniqueFriends';
import { statsPopularCheckins } from './statsPopularCheckins';

export const getOverviewStats = (
  filteredData,
  filterDateRange,
  infoToShow,
  fullBeerData = null
) => {
  const totalUniqueBeerCount = filteredData && filterDuplicateBeers(filteredData)?.length;
  const totalDays = getDateRangeDayCount(filterDateRange);

  const totalPhotos = statsCountTotal(filteredData, 'photo_url');
  const totalVenues = statsCountUnique(filteredData, 'venue_name');
  const totalCities = statsCountUnique(filteredData, 'venue_city');
  const totalBreweries = statsCountUnique(filteredData, 'brewery_name');
  const totalCountries = statsCountUnique(filteredData, 'venue_country');
  const totalVenuesPurchased = statsCountUnique(filteredData, 'purchase_venue');
  const totalBreweryCountries = statsCountUnique(filteredData, 'brewery_country');
  const totalToasts = statsCountTotal(filteredData, 'total_toasts', (item) => item !== 0);
  const totalComments = statsCountTotal(
    filteredData,
    'total_comments',
    (item) => item !== 0
  );
  const totalUniqueFriends = statsCountUniqueFriends(filteredData, 'tagged_friends');
  const beerTypes = getBarChartTopBottomData(filteredData);
  const fullDateRange = fullBeerData
    ? checkFullDateRange(getDefaultEndDate(), fullBeerData, filterDateRange)
    : [false, null];
  const avgRating = calculateAverageRatingScore(filteredData);
  const globalAvgRating = calculateAverageRatingScore(
    filteredData,
    'global_rating_score'
  );
  const { percentageHigher, percentageLower } = getVsTheWorld(filteredData);

  const stats = [
    {
      key: 'Total check-ins',
      value: filteredData.length,
      suffix: `${(filteredData.length / totalDays).toFixed(2)} per day`,
    },
    {
      key: 'Unique beers',
      short_key: 'Unique beers',
      value: totalUniqueBeerCount,
      suffix: `${((totalUniqueBeerCount / filteredData.length) * 100).toFixed(1)}%`,
    },
    {
      key: 'Total breweries',
      value: totalBreweries,
    },
    {
      key: 'Beer styles',
      value: beerTypes.length,
    },
    {
      key: 'Average rating',
      value: (avgRating / 100).toFixed(2),
      suffix: `global rating: ${(globalAvgRating / 100).toFixed(2)}`,
    },
    {
      key: 'Venues drank at',
      short_key: 'Venues',
      value: totalVenues,
      suffix: `${(totalVenues / filteredData.length).toFixed(2)} per check-in`,
    },
    {
      key: 'Venues purchased',
      value: totalVenuesPurchased,
      suffix: `${(totalVenuesPurchased / filteredData.length).toFixed(2)} per check-in`,
    },
    {
      key: 'Cities drank in',
      value: totalCities,
    },
    {
      key: 'Countries drank in',
      value: totalCountries,
    },
    {
      key: 'Brewery countries',
      value: totalBreweryCountries,
    },
    {
      key: 'Photos added',
      value: totalPhotos,
      suffix: `${(totalPhotos / filteredData.length).toFixed(2)} per check-in`,
    },
    {
      key: 'Toasts received',
      value: totalToasts,
      suffix: `${(totalToasts / filteredData.length).toFixed(2)} per check-in`,
    },
    {
      key: 'Comments received',
      value: totalComments,
      suffix: `${(totalComments / filteredData.length).toFixed(2)} per check-in`,
    },
    {
      key: 'Total unique friends',
      value: totalUniqueFriends,
    },
    {
      key: 'Years active',
      value: (totalDays / 365).toFixed(1),
      hide: !fullDateRange[0],
    },
    {
      key: 'Days active',
      value: totalDays,
      hide: !fullDateRange[0],
    },
    {
      key: 'Rating vs. world',
      value: `${percentageHigher}%`,
      suffix: `${percentageLower}% lower`,
    },
    ...statsPopularCheckins(filteredData),
  ];

  return stats
    .filter((stat) => !stat.hide && infoToShow.includes(stat.key))
    .map(({ key, value, short_key, suffix, suffixLink }) => ({
      key,
      short_key,
      value,
      suffix,
      suffixLink,
    }));
};
