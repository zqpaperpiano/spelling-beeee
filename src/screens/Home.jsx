import { useContext } from "react";
import { FlashcardContext } from "../contexts/FlashcardContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const {flashcardSets} = useContext(FlashcardContext)
    const navigate = useNavigate();

    console.log('my flashcard sets: ', flashcardSets);

    return(
        <div className="h-full w-full flex flex-col">
            <div className="h-1/4 w-full">
                <button 
                onClick={() => {navigate('/newset')}}
                className="hf-t w-fit p-4 rounded-lg border-2 border-black hover:cursor-pointer">Add a set</button>
            </div>

            <div className="flex-1 grid grid-cols-3">
                {
                    flashcardSets.length > 0 ?
                    flashcardSets.map((set, index) => {
                        return(
                            <div 
                            key={index}
                            className="h-full w-full flex justify-center items-center border-2 border-black hover:cursor-pointer hover:shadow-xl">
                                {set.setName}
                            </div>
                        )
                    }) :
                    <div>Please add a set </div>
                }
            </div>
        </div>
    )
}

export default Home;