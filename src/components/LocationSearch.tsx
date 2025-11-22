import { useRef } from "react";
import { Autocomplete } from "@react-google-maps/api";
import { t } from "../translations";

interface LocationSearchProps {
  updateLocation: (location: { location: string; utc_offset_minutes: number; lat: number; lng: number }) => void;
}

const LocationSearch: React.FC<LocationSearchProps> = ({updateLocation}) => {
  const autocompleteRef = useRef<Autocomplete | null>(null);

  const onPlaceChanged = () => {
    if (autocompleteRef.current !== null) {
      // @ts-expect-error -- google maps types
      const place = autocompleteRef.current.getPlace();
      if (place.geometry) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        updateLocation({ location: place.formatted_address, utc_offset_minutes: place.utc_offset_minutes, lat, lng });
      }
    }
  };

  const onLoadEvent = (autocomplete: any): void => {
    autocompleteRef.current = autocomplete;
  }

  return (
    <div>
      <Autocomplete onLoad={self => onLoadEvent(self)} onPlaceChanged={onPlaceChanged}>
        <input
          type="text"
          placeholder={t("Search location")}
          className="w-100 bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </Autocomplete>
    </div>
  );
};

export default LocationSearch;
