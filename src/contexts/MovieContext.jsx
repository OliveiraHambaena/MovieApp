import {createContext, useState, useContext, useEffect} from "react"
import { useAuth } from "./AuthContext"

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState([])
    const [isUsingDatabase, setIsUsingDatabase] = useState(false)
    const { user } = useAuth()

    // Check if Supabase is available and load favorites
    useEffect(() => {
        const checkSupabase = async () => {
            try {
                // Try to import supabase dynamically
                const { supabase } = await import("../config/supabase")
                if (supabase) {
                    setIsUsingDatabase(true)
                    if (user) {
                        await loadFavoritesFromDatabase()
                    } else {
                        // Clear favorites when user logs out
                        setFavorites([])
                    }
                }
            } catch (error) {
                console.log('Supabase not available, using localStorage:', error.message)
                setIsUsingDatabase(false)
                loadFavoritesFromLocalStorage()
            }
        }
        
        checkSupabase()
    }, [user])

    const loadFavoritesFromLocalStorage = () => {
        const storedFavs = localStorage.getItem("favorites")
        if (storedFavs) {
            setFavorites(JSON.parse(storedFavs))
        }
    }

    const loadFavoritesFromDatabase = async () => {
        try {
            const { supabase } = await import("../config/supabase")
            const { data, error } = await supabase
                .from('favorites')
                .select('*')
                .eq('user_id', user.id)

            if (error) {
                console.error('Error loading favorites from database:', error)
                // Fallback to localStorage
                loadFavoritesFromLocalStorage()
                return
            }

            // Convert database records to movie objects
            const favoriteMovies = data.map(record => ({
                id: record.movie_id,
                title: record.movie_title,
                poster_path: record.movie_poster_path,
                release_date: record.movie_release_date,
                overview: record.movie_overview
            }))

            setFavorites(favoriteMovies)
        } catch (error) {
            console.error('Error loading favorites from database:', error)
            // Fallback to localStorage
            loadFavoritesFromLocalStorage()
        }
    }

    const addToFavorites = async (movie) => {
        if (isUsingDatabase && user) {
            try {
                const { supabase } = await import("../config/supabase")
                const { error } = await supabase
                    .from('favorites')
                    .insert({
                        user_id: user.id,
                        movie_id: movie.id,
                        movie_title: movie.title,
                        movie_poster_path: movie.poster_path,
                        movie_release_date: movie.release_date,
                        movie_overview: movie.overview
                    })

                if (error) {
                    console.error('Error adding to favorites in database:', error)
                    // Fallback to localStorage
                    addToFavoritesLocalStorage(movie)
                    return
                }

                setFavorites(prev => [...prev, movie])
                return
            } catch (error) {
                console.error('Error adding to favorites in database:', error)
                // Fallback to localStorage
                addToFavoritesLocalStorage(movie)
                return
            }
        }

        // Use localStorage fallback
        addToFavoritesLocalStorage(movie)
    }

    const addToFavoritesLocalStorage = (movie) => {
        setFavorites(prev => {
            const newFavorites = [...prev, movie]
            localStorage.setItem('favorites', JSON.stringify(newFavorites))
            return newFavorites
        })
    }

    const removeFromFavorites = async (movieId) => {
        if (isUsingDatabase && user) {
            try {
                const { supabase } = await import("../config/supabase")
                const { error } = await supabase
                    .from('favorites')
                    .delete()
                    .eq('user_id', user.id)
                    .eq('movie_id', movieId)

                if (error) {
                    console.error('Error removing from favorites in database:', error)
                    // Fallback to localStorage
                    removeFromFavoritesLocalStorage(movieId)
                    return
                }

                setFavorites(prev => prev.filter(movie => movie.id !== movieId))
                return
            } catch (error) {
                console.error('Error removing from favorites in database:', error)
                // Fallback to localStorage
                removeFromFavoritesLocalStorage(movieId)
                return
            }
        }

        // Use localStorage fallback
        removeFromFavoritesLocalStorage(movieId)
    }

    const removeFromFavoritesLocalStorage = (movieId) => {
        setFavorites(prev => {
            const newFavorites = prev.filter(movie => movie.id !== movieId)
            localStorage.setItem('favorites', JSON.stringify(newFavorites))
            return newFavorites
        })
    }
    
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        isUsingDatabase
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}