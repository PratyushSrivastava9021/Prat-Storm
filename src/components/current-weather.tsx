import type { GeocodingResponse, WeatherData } from '@/api/types';
import React from 'react'
import { Card, CardContent } from './ui/card';
import { ArrowDown, ArrowUp, Droplet, Droplets, Wind } from 'lucide-react';
interface CurrentWeatherProps {
    data: WeatherData;
    locationName?: GeocodingResponse;
}
const CurrentWeather = ({ data, locationName }:CurrentWeatherProps) => {
    const {
        weather:[currentWeather],
        main: { temp, feels_like, temp_min, temp_max, pressure, humidity },
        wind: { speed, deg },
    } = data;

    const formatTemp = (temp: number) => `${Math.round(temp)}°C`;

    return (
    <Card className='overflow-hidden mt-6'>
    <CardContent className='p-6'>
        <div className='flex flex-col gap-6'>
            <div className='space-y-4'>
                <div className='space-y-2'>
                    <div className='flex items-end gap-2'>
                        <h2 className='text-3xl font-bold tracking-tighter'>{locationName?.local_name || locationName?.name}</h2>
                        {locationName?.state && <p className='text-sm text-gray-500'>{locationName?.state}</p>}
                        <p className='text-sm text-gray-500'>{locationName?.country}</p>
                    </div>
                    <div>
                        <p className='text-6xl font-bold tracking-tighter'>{formatTemp(temp)}</p>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Feels Like {formatTemp(feels_like)}</p>
                            {/* <p className="text-sm font-medium text-muted-foreground">Humidity {humidity}%</p>
                            <p className="text-sm font-medium text-muted-foreground">Wind Speed {speed} m/s</p>  */}
                        </div>
                        <div className="flex gap-2 text-sm font-medium text-muted-foreground">
                            <span className="flex items-center gap-1 text-blue-500">
                                <ArrowDown className='h-3 w-3' />
                                {formatTemp(temp_min)}
                            </span>
                            <span className="flex items-center gap-1 text-red-500">
                                <ArrowUp className='h-3 w-3' />
                                {formatTemp(temp_max)}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4" >
                    <div className="flex items-center gap-2" >
                        <Droplets className='h-4 w-4 inline-block mr-1 text-blue-500' />
                        <p>Humidity</p>
                        <span className='text-sm font-medium text-muted-foreground'>{humidity}%</span>
                    </div>
                    <div className="flex items-center gap-2" >
                        <Wind className='h-4 w-4 inline-block mr-1 text-blue-500' />
                        <p>Wind Speed</p>
                        <span className='text-sm font-medium text-muted-foreground'>{speed} m/s</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center">
                <div className="relative flex aspect-square w-full max-w-[200px] items-center justify-center">
                   <img src={`https://openweathermap.org/img/wn/${currentWeather.icon}@4x.png`} alt={currentWeather.description}
                   className="h-full w-full object-contain " />
                   <div className="absolute bottom-0 text-center">
                    <p className="text-sm font-medium capitalize" >{currentWeather.description}</p>
                   </div>
                </div>
            </div>
        </div>
    </CardContent>
    </Card>
  )
}

export default CurrentWeather;