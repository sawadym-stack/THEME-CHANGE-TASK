

function Goat() {

    const players = [{id:1,name:"Neymar",no:11},
                     {id:2,name:"Messi",no:10},
                     {id:3,name:"Ronaldo",no:7}]
    const ListItems = players.map(players =><li key={players.id}>
                                                {players.name}:&nbsp;
                                                {players.no}</li>)

    return (
        <ol>
            {ListItems}
        </ol>
    )
}

export default Goat