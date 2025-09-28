import { createContext, useEffect, useState } from "react";

export const FlashcardContext = createContext(null);

export const FlashcardProvider = ({ children }) => {
    const [flashcardSets, setFlashcardSets ] = useState([]);

    useEffect(() => {
        const cache = localStorage.getItem("flashcard_sets")

        if(cache) setFlashcardSets(JSON.parse(cache));
    }, [])

    useEffect(() => {
        if(flashcardSets) localStorage.setItem("flashcard_sets", JSON.stringify(flashcardSets))
    }, [flashcardSets])

    return(
        <FlashcardContext.Provider value={{flashcardSets, setFlashcardSets}}>
            {children}
        </FlashcardContext.Provider>
    )
}