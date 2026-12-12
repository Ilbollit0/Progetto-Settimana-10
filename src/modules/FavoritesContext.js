import { createContext } from 'react';

// Contesto dei preferiti: lo stato vive in Layout e viene letto con use(FavoritesContext)
// da navbar, home, pagina preferiti e pagina di dettaglio.
export const FavoritesContext = createContext({
	favorites: [],
	isFavorite: () => false,
	toggleFavorite: () => {},
	removeFavorite: () => {},
});
