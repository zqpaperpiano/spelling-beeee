import { useContext, useEffect, useState } from "react";
import { FlashcardContext } from "../contexts/FlashcardContext";
import { useNavigate } from "react-router-dom";

const NewSet = ({ set }) => {
    const [setName, setSetName] = useState(set.setName || "");
    const [setTerms, setSetTerms] = useState([set.setTerms || {term: '', definition: ''}])
    const { setFlashcardSets } = useContext(FlashcardContext);
    const navigate = useNavigate();

    const onChangeTermName = (e, index) => {
        setSetTerms(prev =>
            prev.map((card, i) =>
            i === index ? { ...card, term: e.target.value } : card
            )
        );
    }

    const onChangeDefinition = (e, index) => {
        setSetTerms(prev =>
            prev.map((card, i) =>
            i === index ? { ...card, definition: e.target.value } : card
            )
        );
    }

    const onClickSave = () => {
        const new_flashcard_set = {
            setName, setTerms
        }

        setFlashcardSets((prev) => [
            ...prev, new_flashcard_set
        ])
        navigate('/');

    }

    useEffect(() => {
        console.log("set tersm: ", setTerms)
    }, [setTerms])

    const onAddTerms = () => {
        setSetTerms(prev => [...prev, { term: "", definition: "" }]);
    }

    return(
        <div className="h-full w-full overflow-y-scroll p-2">
            <div className="h-1/4 flex items-center">
                <div className="h-full w-1/2 flex flex-col p-2">
                        <div>Set Name: </div>
                        <input
                        className="border-2 border-black"
                        onChange={(e) => {setSetName(e.target.value)}} />
                </div>

                <div className="h-full w-1/2 p-2 flex items-center justify-center">
                    <button
                    onClick={onClickSave}
                        className="border-2 border-black"
                    >Save</button>
                </div>
            </div>

            <div className="flex-1 w-full flex flex-col">
                {
                    setTerms.map((term, index) => {
                        return(
                            <div key={index} className="h-24 w-full grid grid-cols-2  gap-4 grid-row-1">
                                <div className="h-full w-full flex flex-col">
                                    <input 
                                    className="border-2 border-black p-2"
                                    onChange={(e) => {onChangeTermName(e, index)}} placeholder="term" />
                                </div>

                                <div className="h-full w-full flex flex-col">
                                    <input 
                                    className="border-2 border-black p-2"
                                    onChange={(e) => {onChangeDefinition(e, index)}} placeholder="definition" />
                                </div>
                            </div>
                        )
                    })
                }

                <div 
                onClick={onAddTerms}
                className="h-12 w-full flex items-center justify-center hover:cursor-pointer">
                    + New Term
                </div>
            </div>
        </div>
    )
}

export default NewSet;