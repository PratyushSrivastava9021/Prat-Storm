import type { WeatherData } from "@/api/types";
import { format } from "date-fns/format";
import { Gauge,Sunrise, Sunset, Wind } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
interface WeatherDetailsProps {
  data: WeatherData | null;
}

const WeatherDetails = ({ data }: WeatherDetailsProps) => {
  const {wind,main,sys} = data || {};
  
  const formatTime = (timestamp: number) => {
    return format(new Date(timestamp * 1000), "HH:mm");
  }

  const getWindDirection = (deg: number) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return directions[Math.round((deg %= 360) < 0 ? deg + 360 : deg) % 8];

  }

  const details = [
        { 
            title:"Sunrise",
            value: formatTime(sys?.sunrise),
            icon: Sunrise,
            color: "text-orange-500"
        },
        { 
            title:"Sunset",
            value: formatTime(sys?.sunset),
            icon: Sunset,
            color: "text-blue-500"
        },
        {
            title: "Wind Direction",
            value: getWindDirection(wind?.deg),
            icon: Wind,
            color: "text-green-500"
        },
        {
            title: "Pressure",
            value: `${main?.pressure} hPa`,
            icon: Gauge,
            color: "text-purple-500"
        }
    ]

  return (
    <Card className='mt-6'>
      <CardHeader>
        <CardTitle>Weather Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
            {details.map((detail) => (
            <div key={detail.title} className={`flex items-center gap-2 ${detail.color}`}>
                <detail.icon className="h-4 w-4" />
                <span>{detail.title}: {detail.value}</span>
            </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default WeatherDetails