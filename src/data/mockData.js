export const MOCK_USER = {
    name: 'Philemon Paul',
    location: 'Chennai, TN, India',
    coordinates: {
        latitude: 13.0827,
        longitude: 80.2707,
    },
    emergencyContact: {
        name: 'Ronaldo',
        phone: '+91 98765 43210',
    },
};

export const MOCK_ALERTS = [
    {
        id: '1',
        type: 'Wildfire',
        severity: 'high', // safe, warning, high
        title: 'Wildfire Warning',
        description: 'Wildfire reported in North Chennai. Evacuate immediately if in zone A.',
        timestamp: '10 mins ago',
        location: 'North Chennai',
        distance: '2.5 km away',
    },
    {
        id: '2',
        type: 'Flood',
        severity: 'warning',
        title: 'Flash Flood Watch',
        description: 'Heavy rains expected. Avoid Adyar River bank areas.',
        timestamp: '2 hours ago',
        location: 'Adyar River',
        distance: '10 km away',
    },
    {
        id: '3',
        type: 'Cyclone',
        severity: 'safe',
        title: 'Cyclone Alert',
        description: 'Cyclone forming in Bay of Bengal. Monitor updates.',
        timestamp: '1 day ago',
        location: 'Marina Beach Coast',
        distance: '50 km away',
    },
];

export const MOCK_SHELTERS = [
    {
        id: 's1',
        title: 'Chennai Central High',
        distance: '1.2 km',
        capacity: '85%',
        coordinates: { latitude: 13.0850, longitude: 80.2750 },
    },
    {
        id: 's2',
        title: 'Anna Community Hall',
        distance: '3.5 km',
        capacity: '40%',
        coordinates: { latitude: 13.0600, longitude: 80.2500 },
    },
];
