
export default function Controls() {
    return (
        <main>

            <div className="inputshtmlForm" id="htmlForm">
                {/* Levels Controls --> */}

                <div className="levelsControls">
                    <button className="levelUp">
                        Level Up
                    </button>

                    <button className="rename">
                        Rename
                    </button>

                    <button className="levelDown">
                        Level Down
                    </button>
                </div>

                {/* <!-- Inputs Left --> */}
                <div className="inputsLeft">
                    <div>
                        <button className="parentLeft">
                            ← Switch Parent Left
                        </button>
                    </div>

                    <div>
                        <button className="addChild">
                            Add Child +
                        </button>
                    </div>


                </div>

                {/* <!-- Inputs Middle --> */}
                <div className="inputsMiddle">
                    <div className="parentDiv">
                        <label htmlFor="Name">
                            Parent
                            <input type="text" id="Name" placeholder="Name"></input>
                        </label>
                    </div>

                    <div className="childDiv">
                        <label htmlFor="Child">
                            Child
                            <input type="text" id="Child" placeholder="Child"></input>
                        </label>
                    </div>
                </div>

                {/* <!-- Inputs Right --> */}
                <div className="inputsRight">
                    <button className="parentRight">
                        Switch Parent Right →
                    </button>

                    <div>
                        <button className="removeChild">
                            Remove parent
                        </button>
                    </div>

                </div>

               
                {/* export controls */}
                <div id="export">
                    <button id="exportBtn">
                        export json
                    </button>
                    <label htmlFor="importBtn">IMPORT</label>
                    <input type="file" id="importBtn"></input>
                    <hr />
                    <button id="clearBtn">
                        Clear
                    </button>

                    <button id="reset">
                        reset zoom
                    </button>
                </div>

                {/* color controls */}
            
                <div id="colorControls">
                    <div className="colorLevel">
                        <p>Select Level Then Choose a color </p>
                        <div className="colorLevel">
                            <input type="color" id="colorInput" name="colorInput"></input>
                        </div>
                    </div>
                </div>

            </div>

            <div id="miniLogs">

            </div>

        </main>

    )
}
