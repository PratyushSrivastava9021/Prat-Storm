import WeatherSkeleton from '@/components/loading-skeleton';
import { Button } from '@/components/ui/button';
import { useGeolocation } from '@/hooks/use-geolocation';
import { AlertTriangle, MapPin, RefreshCw } from 'lucide-react';
// import React from 'react'
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useReverseGeocodeQuery , useForecastQuery, useWeatherQuery } from '@/hooks/use-weather';
import { useEffect } from 'react';
import CurrentWeather from '@/components/current-weather';
import HourlyTemperature from '@/components/hourly-temperature';
import WeatherDetails from '@/components/weather-details';

const WeatherDashboard = () => {
  const {
    coordinates,
    error:locationError,
    getLocation,
        isLoading:locationLoading
  } = useGeolocation();


  console.log("Coordinates:", coordinates);
  const locationQuery = useReverseGeocodeQuery(coordinates ?? null);
  const forecastQuery = useForecastQuery(coordinates ?? null);
  const weatherQuery = useWeatherQuery(coordinates ?? null);

  console.log("Location Query:", locationQuery);
  console.log("Forecast Query:", forecastQuery);
  console.log("Weather Query:", weatherQuery);

  // If coordinates are not available, we can return early or show a loading state      
  useEffect(() => {
    if (locationQuery && locationQuery.data) {
      console.log(locationQuery.data);
    }
  }, [locationQuery]);

  const handleRefresh = () => {
    getLocation();
    if (coordinates) {
      // reload weather data
      weatherQuery.refetch();
      forecastQuery.refetch();  
      locationQuery.refetch();
    }
  };

  if (locationLoading) {
    return <WeatherSkeleton />;
  }

  if (locationError) {
    return (
    <Alert variant="destructive">
      <AlertTriangle className='h-4 w-4'/>
      <AlertTitle>Location Error!</AlertTitle>
      <AlertDescription className='flex flex-col gap-4'>
        <p>{locationError}</p>
        <Button onClick={getLocation} variant={'outline'} className='w-fit'>
          <MapPin className='mr-2 h-4 w-4'/>
          Enable Location
        </Button>
      </AlertDescription>
    </Alert>
    );
  }

  if(!coordinates){
    return (
    <Alert variant="destructive">
      <AlertTitle>Location Required</AlertTitle>
      <AlertDescription className='flex flex-col gap-4'>
        <p>Please Enable Location Access to see your Local Weather.</p>
        <Button onClick={getLocation} variant={'outline'} className='w-fit'>
          <MapPin className='mr-2 h-4 w-4'/>
          Enable Location
        </Button>
      </AlertDescription>
    </Alert>
    );
  }

  const locationName = locationQuery.data?.[0] || "Unknown Location";
  if(weatherQuery.error || forecastQuery.error) {
    return (
      <Alert variant="destructive">
      <AlertTriangle className='h-4 w-4'/>
      <AlertTitle>Error!</AlertTitle>
      <AlertDescription className='flex flex-col gap-4'>
        <p>Failed to Fetch Weather Data. Please try again later.</p>
        <Button onClick={handleRefresh} variant={'outline'} className='w-fit'>
          <RefreshCw className='mr-2 h-4 w-4'/>
          Retry
        </Button>
      </AlertDescription>
    </Alert>
    )
  }

  if(!weatherQuery.data || !forecastQuery.data){
    return <WeatherSkeleton />;
  }

  return (
    <div>
      {/*Favourite Cities*/}
      <div className='flex items-center justify-between'>
        <h1 className='text-xl font-bold tracking-tight'>My Location</h1>
        <Button 
        variant={'outline'}
        size={"icon"}
        onClick={handleRefresh}
        disabled={weatherQuery.isFetching || forecastQuery.isFetching}
        >
          <RefreshCw className={`h-4 w-4 ${weatherQuery.isFetching || forecastQuery.isFetching ? 'animate-spin' : ''}`}/>
        </Button>
      </div>

      {/* Current and Hourly Weather */}
      <div className='grid gap-6'>
        <div className='flex flex-col lg:flex-row gap-4'>
          {/* Current Weather */}
          <CurrentWeather 
          data={weatherQuery.data} 
          locationName={locationName} 
          />
          {/* Hourly Weather */}
          <HourlyTemperature data={forecastQuery.data} />
          <div>
            {/* details */}
            <WeatherDetails data={weatherQuery.data} />
          </div>
        </div>
        <div>

        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;