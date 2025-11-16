import { useRef } from "react";
import { Autocomplete } from "@react-google-maps/api";

const LocationSearch = ({updateLocation}) => {
  const autocompleteRef = useRef(null);

  const onPlaceChanged = () => {
    if (autocompleteRef.current !== null) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        updateLocation({ location: place.formatted_address, utc_offset_minutes: place.utc_offset_minutes, lat, lng });
      }
    }
  };

  return (
    <div>
      <Autocomplete onLoad={(self) => (autocompleteRef.current = self)} onPlaceChanged={onPlaceChanged}>
        <input
          type="text"
          placeholder="Search location"
          className="w-100 bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </Autocomplete>
    </div>
  );
};

export default LocationSearch;
