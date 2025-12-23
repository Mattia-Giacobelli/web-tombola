import { useState } from "react";

export default function Main() {


    //Numbers to be drawn
    const numbers = [
        { extracted: false, number: 1 },
        { extracted: false, number: 2 },
        { extracted: false, number: 3 },
        { extracted: false, number: 4 },
        { extracted: false, number: 5 },
        { extracted: false, number: 6 },
        { extracted: false, number: 7 },
        { extracted: false, number: 8 },
        { extracted: false, number: 9 },
        { extracted: false, number: 10 },
        { extracted: false, number: 11 },
        { extracted: false, number: 12 },
        { extracted: false, number: 13 },
        { extracted: false, number: 14 },
        { extracted: false, number: 15 },
        { extracted: false, number: 16 },
        { extracted: false, number: 17 },
        { extracted: false, number: 18 },
        { extracted: false, number: 19 },
        { extracted: false, number: 20 },
        { extracted: false, number: 21 },
        { extracted: false, number: 22 },
        { extracted: false, number: 23 },
        { extracted: false, number: 24 },
        { extracted: false, number: 25 },
        { extracted: false, number: 26 },
        { extracted: false, number: 27 },
        { extracted: false, number: 28 },
        { extracted: false, number: 29 },
        { extracted: false, number: 30 },
        { extracted: false, number: 31 },
        { extracted: false, number: 32 },
        { extracted: false, number: 33 },
        { extracted: false, number: 34 },
        { extracted: false, number: 35 },
        { extracted: false, number: 36 },
        { extracted: false, number: 37 },
        { extracted: false, number: 38 },
        { extracted: false, number: 39 },
        { extracted: false, number: 40 },
        { extracted: false, number: 41 },
        { extracted: false, number: 42 },
        { extracted: false, number: 43 },
        { extracted: false, number: 44 },
        { extracted: false, number: 45 },
        { extracted: false, number: 46 },
        { extracted: false, number: 47 },
        { extracted: false, number: 48 },
        { extracted: false, number: 49 },
        { extracted: false, number: 50 },
        { extracted: false, number: 51 },
        { extracted: false, number: 52 },
        { extracted: false, number: 53 },
        { extracted: false, number: 54 },
        { extracted: false, number: 55 },
        { extracted: false, number: 56 },
        { extracted: false, number: 57 },
        { extracted: false, number: 58 },
        { extracted: false, number: 59 },
        { extracted: false, number: 60 },
        { extracted: false, number: 61 },
        { extracted: false, number: 62 },
        { extracted: false, number: 63 },
        { extracted: false, number: 64 },
        { extracted: false, number: 65 },
        { extracted: false, number: 66 },
        { extracted: false, number: 67 },
        { extracted: false, number: 68 },
        { extracted: false, number: 69 },
        { extracted: false, number: 70 },
        { extracted: false, number: 71 },
        { extracted: false, number: 72 },
        { extracted: false, number: 73 },
        { extracted: false, number: 74 },
        { extracted: false, number: 75 },
        { extracted: false, number: 76 },
        { extracted: false, number: 77 },
        { extracted: false, number: 78 },
        { extracted: false, number: 79 },
        { extracted: false, number: 80 },
        { extracted: false, number: 81 },
        { extracted: false, number: 82 },
        { extracted: false, number: 83 },
        { extracted: false, number: 84 },
        { extracted: false, number: 85 },
        { extracted: false, number: 86 },
        { extracted: false, number: 87 },
        { extracted: false, number: 88 },
        { extracted: false, number: 89 },
        { extracted: false, number: 90 }
    ];

    //array of numers from 1 to 99
    const extraction = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
        13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
        41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
        51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
        61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
        71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
        81, 82, 83, 84, 85, 86, 87, 88, 89, 90
    ]

    const [table, setTable] = useState(numbers)
    const [toExtract, setToExtract] = useState(extraction)
    const [extracted, setExtracted] = useState(null)

    //Variable to show/hide auto end game message
    const [opened, setOpened] = useState(false)

    function extractRandomNumber() {

        for (let i = 0; i < 500; i++) {


            const extractedNum = Math.floor(Math.random() * (90 - 1 + 1)) + 1;
            console.log(extractedNum);


            if (toExtract.includes(extractedNum)) {
                setExtracted(extractedNum)
                table.forEach(num => {
                    if (num.number == extractedNum) {
                        num.extracted = true
                    }
                })
                setToExtract(toExtract.filter(item => item != extractedNum))
                console.log(extraction);

                break
            }

            if (toExtract.length === 1) {
                setOpened(true)
            }
        }
    }

    function endGame() {
        setExtracted(null)
        setToExtract(extraction)
        setTable(numbers)
        setOpened(false)
    }



    return (
        <>
            <main>
                <div className="container">
                    <div className="row">
                        <div className="col-9">
                            <div className="row">
                                {table.map(number => {
                                    return (
                                        <div key={number.number} className="col-10">
                                            <span className={`extracted-${number.extracted}`} >
                                                {number.number}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                        <div className="col-3">
                            <button onClick={extractRandomNumber} >
                                Extract
                            </button>

                            {extracted === null ?
                                <span></span>
                                :
                                <span>{extracted}</span>
                            }

                            {toExtract.length < 76 && <button popoverTarget="end-game-popover"
                                popoverTargetAction="show">
                                End Game
                            </button>}
                        </div>
                    </div>

                    <div className={`end-message msg-${opened}`}>
                        <h1>Game finished a Player won the game</h1>
                        <button onClick={endGame}>
                            Close and refresh
                        </button>
                    </div>

                    <div id="end-game-popover" popover="manual">
                        <h1>Game finished a Player won the game</h1>
                        <button onClick={endGame}
                            className="pop-close" popoverTarget="end-game-popover" popoverTargetAction="hide">
                            Close and refresh
                        </button>
                    </div>
                </div>
            </main>
        </>
    )
}