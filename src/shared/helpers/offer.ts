import { isAccommodationType, isAmenityArray, isCity, isUserType, Offer } from '../types/index.js';

export function createOffer(offerData: string) : Offer {
  const [
    title,
    description,
    publishDate,
    city,
    preview,
    photos,
    isPremium,
    rating,
    accommodationType,
    roomsCount,
    guestsCount,
    rentalCost,
    amenities,
    author,
    commentsCount,
    coordinates
  ] = offerData.replace('\n', '').split('\t');

  const [name, email, avatarPath, password, type] = author.split(';');

  return {
    title,
    description,
    publishDate: new Date(publishDate),
    city: isCity(city),
    preview,
    photos: photos.split(';'),
    isPremium: isPremium === 'true',
    rating: Number.parseFloat(rating),
    accommodationType: isAccommodationType(accommodationType),
    roomsCount: Number.parseInt(roomsCount, 10),
    guestsCount: Number.parseInt(guestsCount, 10),
    rentalCost: Number.parseInt(rentalCost, 10),
    amenities: isAmenityArray(amenities.split(';')),
    author: {
      name,
      email,
      avatarPath,
      password,
      type: isUserType(type) ?? 'Standard',
    },
    commentsCount: Number.parseInt(commentsCount, 10),
    coordinates: {
      latitude: Number.parseFloat(coordinates.split(';')[0]),
      longitude: Number.parseFloat(coordinates.split(';')[1]),
    }
  };
}
