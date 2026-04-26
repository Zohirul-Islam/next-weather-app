const data = [
    {
        "location": "Dhaka",
        "latitude": 23.8103,
        "longitude": 90.4125
    },
    {
        "location": "New York",
        "latitude": 40.7128,
        "longitude": -74.0060
    },
    {
        "location": "London",
        "latitude": 51.5074,
        "longitude": -0.1278
    },
    {
        "location": "Tokyo",
        "latitude": 35.6762,
        "longitude": 139.6503
    },
    {
        "location": "Paris",
        "latitude": 48.8566,
        "longitude": 2.3522
    },
    {
        "location": "Sydney",
        "latitude": -33.8688,
        "longitude": 151.2093
    },
    {
        "location": "Dubai",
        "latitude": 25.2048,
        "longitude": 55.2708
    },
    {
        "location": "Singapore",
        "latitude": 1.3521,
        "longitude": 103.8198
    },
    {
        "location": "Toronto",
        "latitude": 43.6532,
        "longitude": -79.3832
    },
    {
        "location": "Berlin",
        "latitude": 52.5200,
        "longitude": 13.4050
    },
    {
        "location": "Moscow",
        "latitude": 55.7558,
        "longitude": 37.6173
    },
    {
        "location": "Beijing",
        "latitude": 39.9042,
        "longitude": 116.4074
    },
    {
        "location": "Delhi",
        "latitude": 28.7041,
        "longitude": 77.1025
    },
    {
        "location": "Bangkok",
        "latitude": 13.7563,
        "longitude": 100.5018
    },
    {
        "location": "Istanbul",
        "latitude": 41.0082,
        "longitude": 28.9784
    },
    {
        "location": "Rome",
        "latitude": 41.9028,
        "longitude": 12.4964
    },
    {
        "location": "Madrid",
        "latitude": 40.4168,
        "longitude": -3.7038
    },
    {
        "location": "Los Angeles",
        "latitude": 34.0522,
        "longitude": -118.2437
    },
    {
        "location": "Chicago",
        "latitude": 41.8781,
        "longitude": -87.6298
    },
    {
        "location": "Seoul",
        "latitude": 37.5665,
        "longitude": 126.9780
    },
    {
        "location": "Johannesburg",
        "latitude": -26.2041,
        "longitude": 28.0473
    },
    {
        "location": "Rio de Janeiro",
        "latitude": -22.9068,
        "longitude": -43.1729
    }
];
function getLocation() {
    return data
}
function getLocationByName(location) {
    if (!location) return null
    const found = data.find(item => item.location.toLocaleLowerCase() === location.toLocaleLowerCase());
    return found || {}
    
}
export {getLocation,getLocationByName}